export type ArtworkStatus = "available" | "sold" | "inquire";

export type Language = "es" | "en";

// Editorial text that exists in both languages. Non-linguistic fields
// (ids, numbers, image paths, proper names) stay plain strings — see
// docs/specs/2026-08-17-language-toggle-design.md for the full split.
export interface LocalizedText {
  es: string;
  en: string;
}

export interface CriticReview {
  critic: LocalizedText;
  role: LocalizedText;
  quote: LocalizedText;
}

// One photo in an exhibition's full gallery (see data/exhibitionGalleries.ts).
// `alt` doubles as a caption where the source filename carried a piece
// title; "Sin título"/"Untitled" where it didn't.
export interface ExhibitionGalleryImage {
  src: string;
  alt: LocalizedText;
  // Optional technical caption data, parsed from the artist's original
  // source filenames (title · dimensions · technique · year). Shown after
  // the title in the figcaption when present. `alt` stays title-only so
  // screen readers aren't read a full spec sheet per image.
  dimensions?: LocalizedText;
  technique?: LocalizedText;
  year?: string;
}

export interface Artwork {
  id: string;
  title: LocalizedText;
  // Optional: many catalogue pieces reached us through source filenames
  // that recorded size/technique but no year — those show "por confirmar"
  // rather than a guessed date. See PROYECTO.md bitácora 2026-08-28.
  year?: number;
  medium: LocalizedText;
  dimensions: LocalizedText;
  // Structured, machine-usable measurements — presence gates the wall
  // simulator (see docs/specs/2026-08-17-wall-simulator-design.md). Kept
  // separate from `dimensions` (free display text, handles "por
  // confirmar" placeholders) since it must always be real numbers.
  realDimensionsCm?: { width: number; height: number };
  image: string;
  additionalImages?: string[];
  seriesId: string;
  status: ArtworkStatus;
  criticReviews?: CriticReview[];
  // Set on synthetic entries that exist ONLY as a lead card in the
  // "Obra destacada" carousel (e.g. an installation shot of a polyptych):
  // the carousel renders them as a plain, non-clickable figure and they
  // never reach the /obra catalogue or get a detail page. See
  // components/FeaturedWorks.tsx.
  featuredOnly?: boolean;
  // Set on entries that appear ONLY in the "Obras disponibles" view
  // (/obra?disponibles=1) and have no /obra/[id] detail route — the grid
  // renders their card without a link. See data/availableExtra.ts.
  noDetailPage?: boolean;
}

export interface Series {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  coverImage: string;
}

export interface Exhibition {
  id: string;
  title: LocalizedText;
  venue: string;
  date: string;
  description: LocalizedText;
  link?: string;
  // Optional identifying photo (install shot, poster, etc.), shown to the
  // right of the entry when present.
  image?: string;
  // Which gallery artist this exhibition belongs to — see data/galleryArtists.ts.
  artistId: string;
}

// One photo in a performance's full gallery (see data/performanceGalleries.ts).
// Same shape as ExhibitionGalleryImage, kept as its own type for domain
// clarity (mirrors the Exhibition/Performance split).
export interface PerformanceGalleryImage {
  src: string;
  alt: LocalizedText;
}

export interface Performance {
  id: string;
  // Kept untranslated, same reasoning as Exhibition.title: these are the
  // artist's own poetic/conceptual titles, not descriptive phrases.
  title: string;
  year: string;
  venue?: string;
  description: LocalizedText;
}

// A video documenting an exhibition (inauguration night, walkthrough,
// etc.), shown on /videos. `exhibitionId` is optional — links back to the
// matching entry in data/exhibitions.ts when one exists, so the video card
// can deep-link to that exhibition's page.
export interface ExhibitionVideo {
  id: string;
  title: LocalizedText;
  venue: string;
  date: string;
  src: string;
  exhibitionId?: string;
  // Portrait footage (phone-shot): rendered at phone width instead of the
  // full 16:9 column so it doesn't tower over the page.
  vertical?: boolean;
  // Still frame for the /videos list (public/images/videos/), so the page
  // shows thumbnails instead of loading every <video> up front.
  poster?: string;
  // Display length, "m:ss".
  duration?: string;
}

// A minimal entity for grouping exhibitions by artist on /exposiciones.
// Intentionally NOT the same as `Artist` below (the single-artist profile
// used by Hero/Sobre mí/etc.) — this is scoped to the exhibitions page only,
// so the gallery can list more artists there without restructuring the rest
// of the site. See docs/specs decision in PROYECTO.md bitácora, 2026-08-17.
export interface GalleryArtist {
  id: string;
  name: string;
}

export interface BiographySection {
  heading?: LocalizedText;
  paragraphs: LocalizedText[];
}

export interface Artist {
  name: string;
  tagline: LocalizedText;
  shortBio: LocalizedText;
  // Full biography for /sobre-mi, one entry per section. `heading` is
  // optional so a section can run on as plain prose.
  biography: BiographySection[];
  portraitImage: string;
  portraitCredit?: string;
  heroImage: string;
  email: string;
  // WhatsApp number, digits only with country code (Mexico: 52), as wa.me expects.
  whatsapp: string;
  socials: {
    instagram?: string;
    twitter?: string;
    // External reference pages about the artist. Used only as `sameAs` in the
    // Person JSON-LD; no component renders them.
    cubanArtResources?: string;
    askart?: string;
    mocaa?: string;
    // Authority records: they tell search engines and AI which entity the
    // site is about (Knowledge Graph).
    wikidata?: string;
    viaf?: string;
    isni?: string;
    artnet?: string;
  };
}
