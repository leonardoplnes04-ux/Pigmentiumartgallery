"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArtworkCard from "@/components/ArtworkCard";
import AvailableSpecModal from "@/components/AvailableSpecModal";
import { realArtworks } from "@/lib/artworks";
import { availableExtra } from "@/data/availableExtra";
import type { Artwork } from "@/data/types";
import { useLanguage } from "@/hooks/useLanguage";
import { seoCopy } from "@/data/seoCopy";
import { SEO_PREVIEW } from "@/lib/seoPreview";

// Per-viewer, PROVISIONAL custom order for the "Obras disponibles" view.
// Stored only in that browser; never affects the published order until
// it's baked into data/availableExtra.ts by hand.
const ORDER_KEY = "disponibles-order-v1";
const HIDDEN_KEY = "disponibles-hidden-v1";

// The draggable grid used for /obra?disponibles=1. Lazy + ssr:false so its
// framer-motion dependency never touches the main /obra catalogue bundle.
const DisponiblesReorder = dynamic(
  () => import("@/components/DisponiblesReorder"),
  { ssr: false }
);

function subscribeToSearch(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}
const getSearch = () => window.location.search;
const getServerSearch = () => "";

// Soft navigations inside /obra (e.g. header "Obra" from ?disponibles=1)
// change the query without any event useSyncExternalStore can hear. This
// renders nothing and only reports query changes; it is the ONLY consumer
// of useSearchParams, inside its own Suspense, so only this empty node
// skips prerendering and the catalogue HTML stays in the static page.
function SearchChangeWatcher({ onChange }: { onChange: () => void }) {
  const query = useSearchParams().toString();
  useEffect(() => {
    onChange();
  }, [query, onChange]);
  return null;
}

function applyOrder(base: Artwork[], ids: string[] | null): Artwork[] {
  if (!ids || ids.length === 0) return base;
  const byId = new Map(base.map((a) => [a.id, a]));
  const seen = new Set<string>();
  const out: Artwork[] = [];
  for (const id of ids) {
    const a = byId.get(id);
    if (a && !seen.has(id)) {
      out.push(a);
      seen.add(id);
    }
  }
  for (const a of base) if (!seen.has(a.id)) out.push(a); // any not in the saved list
  return out;
}

function ObraGrid() {
  const { t, href, pick } = useLanguage();
  // The "Obras disponibles" pieces have no detail route; clicking one opens
  // its spec sheet in a modal instead (see components/AvailableSpecModal).
  const [specArtwork, setSpecArtwork] = useState<Artwork | null>(null);

  // Provisionally hidden pieces (the "×" on a card). Separate from the
  // order so removing a piece never disturbs the arrangement.
  const [hidden, setHidden] = useState<string[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(HIDDEN_KEY);
      if (!raw) return;
      const live = new Set(availableExtra.map((a) => a.id));
      // Drop ids that no longer exist (e.g. baked out of the data file).
      setHidden((JSON.parse(raw) as string[]).filter((id) => live.has(id)));
    } catch {
      /* ignore */
    }
  }, []);
  const hideArtwork = (id: string) => {
    setHidden((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem(HIDDEN_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };
  const restoreHidden = () => {
    try {
      localStorage.removeItem(HIDDEN_KEY);
    } catch {
      /* ignore */
    }
    setHidden([]);
  };

  const [savedOrder, setSavedOrder] = useState<string[] | null>(null);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(ORDER_KEY);
      if (!raw) return;
      const live = new Set(availableExtra.map((a) => a.id));
      setSavedOrder((JSON.parse(raw) as string[]).filter((id) => live.has(id)));
    } catch {
      /* ignore */
    }
  }, []);
  // `visibleIds` is the new order of the *visible* cards only. Merge it
  // back into the full list without moving the hidden pieces, so hiding a
  // piece never disturbs the arrangement (and it lands back in place if
  // restored).
  const saveOrder = (visibleIds: string[]) => {
    const full = applyOrder(availableExtra, savedOrder).map((a) => a.id);
    const hiddenSet = new Set(hidden);
    let vi = 0;
    const merged = full.map((id) =>
      hiddenSet.has(id) ? id : visibleIds[vi++] ?? id
    );
    try {
      localStorage.setItem(ORDER_KEY, JSON.stringify(merged));
    } catch {
      /* ignore */
    }
    setSavedOrder(merged);
  };
  const resetOrder = () => {
    try {
      localStorage.removeItem(ORDER_KEY);
    } catch {
      /* ignore */
    }
    setSavedOrder(null);
  };

  const orderedExtra = useMemo(
    () => applyOrder(availableExtra, savedOrder),
    [savedOrder]
  );
  const visibleExtra = useMemo(
    () => orderedExtra.filter((a) => !hidden.includes(a.id)),
    [orderedExtra, hidden]
  );
  // /obra              -> full catalogue (masonry, links to detail pages)
  // /obra?disponibles=1 -> only the available pieces (masonry, tap = spec
  //                        modal; they have no detail route)
  // /obra?disponibles=1&orden=1 -> the PROVISIONAL drag tool to reorder /
  //                        add / remove those pieces (see DisponiblesReorder
  //                        + PROYECTO.md). Its result is pasted back and
  //                        baked into data/availableExtra.ts, which is
  //                        already in the owner's curated order.
  //
  // The query is read with useSyncExternalStore, NOT useSearchParams: the
  // latter made the whole page bail out to client-side rendering, so the
  // prerendered /obra and /en/works HTML had no H1, no cards and no links
  // to the artwork pages (invisible to AI crawlers; GEO audit 2026-11-24).
  // Server snapshot "" -> the full catalogue is prerendered; on hydration
  // React re-renders with the real query; on client navigation it reads
  // window.location.search right away (no flash of the full catalogue).
  // SearchChangeWatcher (below) bumps this state on soft navigations so the
  // snapshot is read again.
  const search = useSyncExternalStore(subscribeToSearch, getSearch, getServerSearch);
  const [, setQueryTick] = useState(0);
  const onQueryChange = useCallback(() => setQueryTick((n) => n + 1), []);
  const watcher = (
    <Suspense fallback={null}>
      <SearchChangeWatcher onChange={onQueryChange} />
    </Suspense>
  );
  const params = new URLSearchParams(search);
  const onlyAvailable = params.get("disponibles") === "1";
  const reorderMode = onlyAvailable && params.get("orden") === "1";

  if (reorderMode) {
    return (
      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14 md:py-16">
        {watcher}
        <p className="text-xs uppercase tracking-widest text-muted">
          {t.catalog.eyebrow}
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl">
          {t.hero.ctaTertiary}
        </h1>
        <DisponiblesReorder
          items={visibleExtra}
          onChange={saveOrder}
          onReset={resetOrder}
          onOpen={setSpecArtwork}
          onHide={hideArtwork}
          hiddenCount={hidden.length}
          onRestoreHidden={restoreHidden}
        />
        <AvailableSpecModal
          artwork={specArtwork}
          onClose={() => setSpecArtwork(null)}
        />
      </main>
    );
  }

  const items = onlyAvailable ? availableExtra : realArtworks;

  return (
    <main
      className={
        // Wider shell for the available grid so 4 columns land at roughly
        // the same card size the 3-column layout had at max-w-6xl.
        onlyAvailable
          ? "mx-auto max-w-screen-2xl px-5 py-10 sm:px-6 sm:py-14 md:py-16"
          : "mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14 md:py-16"
      }
    >
      {watcher}
      <p className="text-xs uppercase tracking-widest text-muted">{t.catalog.eyebrow}</p>
      <h1 className="mt-2 font-serif text-3xl sm:text-4xl">
        {onlyAvailable ? t.hero.ctaTertiary : t.catalog.title}
      </h1>
      {/* Intro (SEO preview flag only): two sentences before the grid. */}
      {SEO_PREVIEW && !onlyAvailable && (
        <p className="mt-4 max-w-3xl leading-relaxed text-muted">
          {pick(seoCopy.catalogIntro)}{" "}
          <Link href={href("/como-adquirir-obra")} data-cta="catalog-acquire" className="text-ink underline underline-offset-4 hover:text-muted">
            {pick(seoCopy.catalogAcquire)}
          </Link>
        </p>
      )}

      {/* /obra: CSS-columns masonry (packs under the shortest column).
          /obra?disponibles=1: a real CSS grid so the pieces read strictly
          left-to-right, top-to-bottom in the curated order — rows can be
          uneven height (items-start) because each card keeps the photo's
          own aspect ratio (ArtworkCard, from data/imageDimensions.ts),
          nothing is cropped to a square. */}
      <div
        className={
          onlyAvailable
            ? "mt-8 grid grid-cols-2 items-start gap-4 sm:mt-12 sm:grid-cols-3 lg:grid-cols-4"
            : "mt-8 columns-1 gap-8 sm:mt-12 sm:columns-2 lg:columns-3"
        }
      >
        {items.map((artwork) =>
          artwork.noDetailPage ? (
            <button
              key={artwork.id}
              type="button"
              onClick={() => setSpecArtwork(artwork)}
              className={
                onlyAvailable
                  ? "block w-full text-left"
                  : "mb-8 block w-full break-inside-avoid text-left"
              }
            >
              <ArtworkCard artwork={artwork} hideCaption={onlyAvailable} />
            </button>
          ) : (
            <Link
              key={artwork.id}
              href={href(`/obra/${artwork.id}`)}
              className="mb-8 block break-inside-avoid"
            >
              <ArtworkCard artwork={artwork} />
            </Link>
          )
        )}
      </div>

      <AvailableSpecModal
        artwork={specArtwork}
        onClose={() => setSpecArtwork(null)}
      />
    </main>
  );
}

export default function CatalogPage() {
  return (
    <>
      <Header />
      <ObraGrid />
      <Footer />
    </>
  );
}
