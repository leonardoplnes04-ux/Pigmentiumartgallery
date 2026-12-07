"use client";

import Link from "next/link";
import { artist } from "@/data/artist";
import { seoCopy } from "@/data/seoCopy";
import { SEO_PREVIEW } from "@/lib/seoPreview";
import type { Artwork } from "@/data/types";
import { useLanguage } from "@/hooks/useLanguage";
import { SITE_URL } from "@/lib/seo";
import { artworkWhatsappText, whatsappUrl } from "@/lib/whatsapp";

// Primary call to action of every artwork page (full page and the "disponibles"
// modal). Opens /contacto with the piece already loaded (title, year, ref and
// image), so the visitor never has to describe which work they mean.
//
// The note under the button explains, in a positive tone, why there is no
// public price: each piece is handled personally. Never mention taxes here
// (explicit request from the owner, 2026-11-18).
export default function InquireBlock({
  artwork,
  title,
}: {
  artwork: Artwork;
  title: string;
}) {
  const { t, language, pick, href: localize } = useLanguage();
  const href = localize(`/contacto?obra=${encodeURIComponent(
    `${artwork.year ? `${title} (${artwork.year})` : title} · ref. ${artwork.id}`
  )}&img=${encodeURIComponent(artwork.image)}`);
  // Secondary CTA (2026-12-07): the chat opens with the work already named.
  const whatsappHref = whatsappUrl(
    artist.whatsapp,
    artworkWhatsappText(language, {
      title,
      year: artwork.year,
      id: artwork.id,
      url: `${SITE_URL}${localize(`/obra/${artwork.id}`)}`,
    })
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href={href}
          data-cta="inquire-artwork"
          className="inline-block bg-ink px-7 py-3.5 text-xs uppercase tracking-widest text-background transition hover:opacity-85"
        >
          {t.detail.inquireCta}
        </Link>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="inquire-artwork-whatsapp"
          className="inline-block border border-ink px-7 py-3.5 text-xs uppercase tracking-widest text-ink transition hover:bg-ink hover:text-background"
        >
          {t.detail.inquireWhatsapp}
        </a>
      </div>
      <p className="mt-3 text-sm text-muted">
        {t.detail.inquireNote}
        {SEO_PREVIEW && (
          <>
            {" "}
            <Link href={localize("/como-adquirir-obra")} data-cta="inquire-howto" className="text-ink underline underline-offset-4 hover:text-muted">
              {pick(seoCopy.inquireHowTo)}
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
