import type { LocalizedText } from "./types";

// Short interface strings added by the SEO/AI work (branch seo-ia-2026-11).
// Kept apart from data/translations.ts so that file stays untouched; every
// string here is only rendered with the preview flag on (lib/seoPreview.ts).

export const seoCopy = {
  aboutWork: { es: "Sobre la obra", en: "About the work" },
  draftBadge: { es: "Borrador", en: "Draft" },

  // /obra intro (C3) — two sentences before the grid.
  catalogIntro: {
    es: "Pintura contemporánea cubana de Segundo Planes, artista de la generación de los 80 formado en la Escuela Nacional de Arte y el Instituto Superior de Arte de La Habana. Cada ficha reúne técnica, medidas y año cuando están confirmados, y desde ella puedes solicitar información para adquirir la obra.",
    en: "Contemporary Cuban painting by Segundo Planes, an artist of the 1980s generation trained at the Escuela Nacional de Arte and the Instituto Superior de Arte in Havana. Each page lists technique, dimensions and year when confirmed, and from it you can request information to acquire the work.",
  },

  // Footer links to the new pages (C4).
  footerTopicsLabel: { es: "Sobre el artista", en: "About the artist" },
  footerPress: { es: "Prensa y bibliografía", en: "Press and bibliography" },
  footerCubanArt: { es: "Generación de los 80", en: "1980s generation" },
  footerAcquire: { es: "Cómo adquirir obra", en: "How to acquire artwork" },
  // Entry links to /como-adquirir-obra (2026-12-07): menu, artwork page,
  // catalogue intro and contact page.
  navAcquire: { es: "Adquirir obra", en: "Acquire" },
  inquireHowTo: { es: "¿Cómo adquirir esta obra?", en: "How to acquire this work" },
  catalogAcquire: { es: "Cómo adquirir una obra", en: "How to acquire a work" },
  contactAcquire: { es: "Conozca el proceso de adquisición", en: "See the acquisition process" },
} satisfies Record<string, LocalizedText | Record<string, LocalizedText>>;
