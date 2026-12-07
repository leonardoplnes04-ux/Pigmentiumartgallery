"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LinkedText from "@/components/LinkedText";
import AcquireForm from "@/components/AcquireForm";
import { acquireUi, topicPages } from "@/data/topicPages";
import { artist } from "@/data/artist";
import { imageDimensions } from "@/data/imageDimensions";
import { findRealArtwork } from "@/lib/artworks";
import { isConfirmed } from "@/lib/artworkText";
import { whatsappUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/hooks/useLanguage";
import type { Artwork } from "@/data/types";

// /como-adquirir-obra and /en/how-to-acquire-artwork, design A2 ("private
// invitation" in the site's own palette), approved 2026-12-07:
// docs/superpowers/specs/2026-12-07-como-adquirir-a2-design.md.
// Copy: topicPages.acquire (approved text) + acquireUi (interface copy).

const page = topicPages.acquire;
const [processSec, visitSec, fichaSec, artistSec, whoSec, galleriesSec] = page.sections;

const SECTIONS = ["process", "visit", "who", "artist", "works", "faq"] as const;
type SectionId = (typeof SECTIONS)[number];
const sectionId = (s: SectionId) => `adquirir-${s}`;

// Ink band stays dark in both themes.
const BAND = "bg-[#1e1e1e] text-[#ededed] dark:bg-[#111111]";
const BTN_INK = "inline-flex items-center justify-center gap-2.5 bg-ink px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-background transition hover:opacity-85";
const BTN_LINE = "inline-flex items-center justify-center gap-2.5 border border-ink px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-ink transition hover:bg-ink hover:text-background";
const H2 = "font-serif text-[clamp(1.9rem,3vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.015em] [text-wrap:balance]";

function Plate({ artwork, eager = false, className = "" }: { artwork: Artwork; eager?: boolean; className?: string }) {
  const { pick } = useLanguage();
  const dim = imageDimensions[artwork.image];
  return (
    <div className={`group overflow-hidden border border-line bg-white p-2 dark:bg-[#232323] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={artwork.image}
        width={dim?.w}
        height={dim?.h}
        alt={`${pick(artwork.title)}, ${pick(artwork.medium)}${artwork.year ? `, ${artwork.year}` : ""}`}
        loading={eager ? "eager" : "lazy"}
        className="h-auto w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    </div>
  );
}

function caption(artwork: Artwork, pick: (t: { es: string; en: string }) => string) {
  return [
    isConfirmed(pick(artwork.medium)) ? pick(artwork.medium) : null,
    isConfirmed(pick(artwork.dimensions)) ? pick(artwork.dimensions) : null,
  ]
    .filter(Boolean)
    .join(", ");
}

const Icon = {
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4" aria-hidden="true">
      <path d="M4 6h16v12H4z" /><path d="m4 7 8 6 8-6" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4" aria-hidden="true">
      <rect x="4" y="5" width="16" height="15" /><path d="M4 10h16M9 3v4M15 3v4" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  wall: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="mt-0.5 h-6 w-6 flex-none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" /><rect x="7" y="6.5" width="10" height="8" /><path d="M3 18h18" />
    </svg>
  ),
};

export default function AcquirePage() {
  const { pick, href } = useLanguage();
  const [prices, visit] = page.whatsappCtas!;
  const pricesHref = whatsappUrl(artist.whatsapp, pick(prices.message));
  const visitHref = whatsappUrl(artist.whatsapp, pick(visit.message));
  const hero = findRealArtwork(acquireUi.heroWork);
  const works = (page.works?.ids ?? [])
    .map((id) => findRealArtwork(id))
    .filter((a): a is Artwork => Boolean(a && !a.noDetailPage && !a.featuredOnly));
  const visitWork = works.find((w) => w.id === "obra-44") ?? works[0];

  // Highlights the section being read in the side index.
  const [current, setCurrent] = useState<SectionId>("process");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.id.replace("adquirir-", "") as SectionId);
        }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(sectionId(s));
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const wa = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <>
      <Header />
      <main className="pb-20 sm:pb-0">
        {/* ---------- the open invitation ---------- */}
        <div className="mx-auto max-w-6xl px-5 pb-8 pt-6 sm:px-6 sm:pt-10">
          <article className="grid grid-cols-1 border border-line bg-white shadow-[0_30px_60px_-40px_rgba(30,30,30,0.35)] motion-safe:animate-[acquireRise_.9s_cubic-bezier(.16,1,.3,1)_both] lg:grid-cols-[1.05fr_1fr] dark:bg-[#202020]">
            {hero && (
              <figure className="order-2 flex flex-col justify-center gap-4 bg-[#f1f1f0] p-6 sm:p-10 lg:order-1 dark:bg-[#1a1a1a]">
                <Plate artwork={hero} eager />
                <figcaption className="text-[0.82rem] leading-relaxed text-muted">
                  <Link href={href(`/obra/${hero.id}`)} className="font-serif text-[0.95rem] italic text-ink hover:underline">
                    {pick(hero.title)}
                  </Link>
                  {hero.year ? `, ${hero.year}` : ""}. {caption(hero, pick)}.
                </figcaption>
              </figure>
            )}
            <div className="relative order-1 flex flex-col justify-center p-7 sm:p-12 lg:order-2">
              <span aria-hidden="true" className="pointer-events-none absolute inset-3.5 border border-line" />
              <h1 className="mb-5 font-serif text-[clamp(2.2rem,3.8vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.02em] [text-wrap:balance]">
                {pick(page.h1)}
              </h1>
              <p className="mb-7 max-w-[36em] text-[clamp(1rem,1.15vw,1.1rem)] leading-[1.7] text-ink/85">
                <LinkedText text={pick(page.lead)} />
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="#solicitud" data-cta="acquire-hero-form" className={BTN_INK}>
                  {Icon.mail}
                  {pick(prices.label)}
                </a>
                <a href={visitHref} {...wa} data-cta="topic-acquire-whatsapp-visit-top" className={BTN_LINE}>
                  {Icon.calendar}
                  {pick(visit.label)}
                </a>
              </div>
              <p className="mt-5 text-sm text-muted">{pick(acquireUi.heroNote)}</p>
            </div>
          </article>

          <p className="mt-6 flex flex-wrap items-baseline gap-x-7 gap-y-1.5 border-y border-line py-4 text-sm">
            <span className="font-medium">{pick(acquireUi.proofLabel)}</span>
            {acquireUi.proof.map((p) => (
              <span key={p.es} className="font-serif text-[1.02rem]">{pick(p)}</span>
            ))}
          </p>
        </div>

        {/* ---------- reply card ---------- */}
        <section id="solicitud" aria-labelledby="acquire-reply" className={`${BAND} scroll-mt-20 py-14 sm:py-20`}>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.2fr] lg:gap-20">
            <div>
              <h2 id="acquire-reply" className="font-serif text-[clamp(2rem,3.2vw,2.8rem)] font-medium leading-[1.1] tracking-[-0.015em]">
                {pick(acquireUi.replyTitle)}
              </h2>
              <p className="mt-4 max-w-[30em] text-[#b4b4b4]">{pick(acquireUi.replyIntro)}</p>
              <ul className="mt-8 border-t border-[#3a3a3a]">
                <li className="border-b border-[#3a3a3a]">
                  <a href={pricesHref} {...wa} data-cta="topic-acquire-whatsapp-prices-reply" className="flex items-center justify-between gap-4 py-4 transition-[padding] duration-300 hover:pl-1.5">
                    <span>
                      {pick(acquireUi.channelWhatsapp)}
                      <small className="block text-[0.84rem] text-[#b4b4b4]">{pick(acquireUi.channelWhatsappSub)}</small>
                    </span>
                    {Icon.arrow}
                  </a>
                </li>
                <li className="border-b border-[#3a3a3a]">
                  <a href={`mailto:${artist.email}`} data-cta="acquire-email" className="flex items-center justify-between gap-4 py-4 transition-[padding] duration-300 hover:pl-1.5">
                    <span>
                      {pick(acquireUi.channelEmail)}
                      <small className="block text-[0.84rem] text-[#b4b4b4]">{pick(acquireUi.channelEmailSub)}</small>
                    </span>
                    {Icon.arrow}
                  </a>
                </li>
              </ul>
            </div>
            <AcquireForm />
          </div>
        </section>

        {/* ---------- body with side index ---------- */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 pt-16 sm:px-6 sm:pt-24 lg:grid-cols-[200px_1fr] lg:gap-20">
          <nav aria-label={pick(acquireUi.toc)} className="sticky top-24 hidden self-start lg:block">
            <ol className="border-l border-line">
              {SECTIONS.map((s) => (
                <li key={s}>
                  <a
                    href={`#${sectionId(s)}`}
                    aria-current={current === s ? "location" : undefined}
                    className={`-ml-px block border-l py-1.5 pl-4 text-[0.86rem] transition-colors ${
                      current === s ? "border-ink font-medium text-ink" : "border-transparent text-muted hover:text-ink"
                    }`}
                  >
                    {pick(acquireUi.tocItems[s])}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0">
            {/* process */}
            <section id={sectionId("process")} className="scroll-mt-24 border-b border-line pb-16 sm:pb-24">
              <h2 className={`${H2} mb-8`}>{pick(processSec.heading!)}</h2>
              <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6 xl:before:absolute xl:before:left-5 xl:before:right-5 xl:before:top-5 xl:before:h-px xl:before:bg-line">
                {processSec.steps!.map((step, i, all) => (
                  <li key={i} className="relative">
                    <span
                      className={`relative mb-4 grid h-10 w-10 place-items-center rounded-full border border-ink font-serif text-lg ${
                        i === all.length - 1 ? "bg-ink text-background" : "bg-background"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <p className="text-[0.95rem] leading-relaxed text-ink/85">
                      <LinkedText text={pick(step)} />
                    </p>
                  </li>
                ))}
              </ol>
              {processSec.paragraphs?.map((p, i) => (
                <div key={i} className="mt-10 flex max-w-[46em] gap-4 border border-line bg-white p-5 text-[0.95rem] dark:bg-[#202020]">
                  {Icon.wall}
                  <p><LinkedText text={pick(p)} /></p>
                </div>
              ))}
            </section>

            {/* visit */}
            <section id={sectionId("visit")} className="grid scroll-mt-24 grid-cols-1 items-center gap-8 border-b border-line py-16 sm:py-24 md:grid-cols-[1.1fr_1fr] md:gap-12">
              {visitWork && <Plate artwork={visitWork} />}
              <div>
                <h2 className={`${H2} mb-5`}>{pick(visitSec.heading!)}</h2>
                {visitSec.paragraphs?.map((p, i) => (
                  <p key={i} className="max-w-[40em] leading-relaxed"><LinkedText text={pick(p)} /></p>
                ))}
                <a href={visitHref} {...wa} data-cta="topic-acquire-whatsapp-visit-section" className={`${BTN_INK} mt-6 w-full sm:w-auto`}>
                  {Icon.calendar}
                  {pick(visit.label)}
                </a>
              </div>
            </section>

            {/* who + collections */}
            <section id={sectionId("who")} className="scroll-mt-24 border-b border-line py-16 sm:py-24">
              <h2 className={`${H2} mb-5`}>{pick(whoSec.heading!)}</h2>
              {whoSec.paragraphs?.map((p, i) => (
                <p key={i} className="max-w-[40em] leading-relaxed"><LinkedText text={pick(p)} /></p>
              ))}
              <ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {acquireUi.collections.map((c) => (
                  <li key={c.name.es} className={`border-t border-line py-4 font-serif leading-snug ${c.lead ? "text-[1.55rem]" : "text-[1.25rem]"}`}>
                    {pick(c.name)}
                    <small className="mt-1 block font-sans text-[0.8rem] text-muted">{pick(c.place)}</small>
                  </li>
                ))}
              </ul>
            </section>

            {/* artist + timeline */}
            <section id={sectionId("artist")} className="scroll-mt-24 border-b border-line py-16 sm:py-24">
              <h2 className={`${H2} mb-5`}>{pick(artistSec.heading!)}</h2>
              {artistSec.paragraphs?.map((p, i) => (
                <p key={i} className="max-w-[40em] leading-relaxed"><LinkedText text={pick(p)} /></p>
              ))}
              <ol className="relative mt-10 grid grid-cols-2 gap-y-7 sm:grid-cols-4 sm:before:absolute sm:before:left-0 sm:before:right-0 sm:before:top-[6px] sm:before:h-px sm:before:bg-ink">
                {acquireUi.timeline.map((t) => (
                  <li key={t.year} className="relative pt-6 before:absolute before:left-0 before:top-0 before:h-[13px] before:w-[13px] before:rounded-full before:bg-ink">
                    <b className="block font-serif text-[1.6rem] font-medium leading-tight">{t.year}</b>
                    <span className="text-sm text-muted">{pick(t.label)}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* works */}
            <section id={sectionId("works")} className="scroll-mt-24 border-b border-line py-16 sm:py-24">
              <h2 className={`${H2} mb-8`}>{pick(page.works!.heading)}</h2>
              <div className="grid grid-cols-2 items-end gap-5 md:grid-cols-6">
                {works.map((w, i) => (
                  <Link
                    key={w.id}
                    href={href(`/obra/${w.id}`)}
                    className={i === 0 ? "col-span-2 md:col-span-2" : "md:col-span-2"}
                  >
                    <Plate artwork={w} />
                    <p className="mt-2.5 text-[0.82rem] leading-snug text-muted">
                      <span className="block font-serif text-base text-ink">{pick(w.title)}</span>
                      {[isConfirmed(pick(w.medium)) ? pick(w.medium) : null, w.year].filter(Boolean).join(", ")}
                    </p>
                  </Link>
                ))}
              </div>
              <Link href={href("/obra")} data-cta="acquire-catalog" className={`${BTN_LINE} mt-8 w-full sm:w-auto`}>
                {pick(acquireUi.catalogCta)}
              </Link>
              <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
                {[fichaSec, galleriesSec].map((s, i) => (
                  <div key={i}>
                    <h3 className="mb-3 font-serif text-[1.45rem] font-medium">{pick(s.heading!)}</h3>
                    {s.paragraphs?.map((p, j) => (
                      <p key={j} className="leading-relaxed"><LinkedText text={pick(p)} /></p>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            {/* faq */}
            <section id={sectionId("faq")} className="scroll-mt-24 py-16 sm:py-24">
              <h2 className={`${H2} mb-8`}>{pick(page.faq!.heading)}</h2>
              <div className="border-t border-ink">
                {page.faq!.items.map((item, i) => (
                  <details key={i} open={i === 0} className="group border-b border-line">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-8 py-5 font-serif text-[clamp(1.1rem,1.4vw,1.25rem)] [&::-webkit-details-marker]:hidden">
                      {pick(item.q)}
                      <span aria-hidden="true" className="relative h-3 w-3 flex-none transition-transform duration-300 group-open:rotate-45 before:absolute before:left-0 before:top-1/2 before:h-px before:w-3 before:bg-ink after:absolute after:left-1/2 after:top-0 after:h-3 after:w-px after:bg-ink" />
                    </summary>
                    <p className="mb-5 max-w-[42em] leading-relaxed text-ink/75">{pick(item.a)}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* ---------- close ---------- */}
        <section className={`${BAND} mt-8 px-6 py-16 text-center sm:py-24`}>
          <h2 className="mx-auto max-w-[17em] font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1.12] [text-wrap:balance]">
            {pick(acquireUi.closeTitle)}
          </h2>
          <p className="mx-auto mb-8 mt-4 max-w-[34em] text-[#b4b4b4]">{pick(acquireUi.closeBody)}</p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#solicitud" data-cta="acquire-close-form" className="inline-flex items-center justify-center bg-[#f9f9f9] px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-[#1e1e1e] transition hover:opacity-85">
              {pick(acquireUi.closeForm)}
            </a>
            <a href={pricesHref} {...wa} data-cta="topic-acquire-whatsapp-prices-end" className="inline-flex items-center justify-center border border-[#6a6a6a] px-6 py-3.5 text-xs font-medium uppercase tracking-widest transition hover:bg-[#f9f9f9] hover:text-[#1e1e1e]">
              {pick(acquireUi.closeWhatsapp)}
            </a>
          </div>
        </section>
      </main>
      <Footer />

      {/* mobile action bar (replaces the global contact dock on this page) */}
      <nav aria-label={pick(acquireUi.mobileCost)} className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-background sm:hidden">
        <a href="#solicitud" data-cta="acquire-mobile-form" className="bg-ink py-4 text-center text-[0.7rem] font-medium uppercase tracking-widest text-background">
          {pick(acquireUi.mobileCost)}
        </a>
        <a href={visitHref} {...wa} data-cta="topic-acquire-whatsapp-visit-mobile" className="py-4 text-center text-[0.7rem] font-medium uppercase tracking-widest">
          {pick(acquireUi.mobileVisit)}
        </a>
      </nav>
    </>
  );
}
