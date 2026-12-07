// WhatsApp links with a pre-written message, so every chat starts by saying
// what the visitor wants (prices list, a visit, a specific work). No imports,
// so Node can run its tests directly (lib/whatsapp.test.mjs).

export function whatsappUrl(number: string, text?: string): string {
  const base = `https://wa.me/${number}`;
  return text && text.trim() ? `${base}?text=${encodeURIComponent(text)}` : base;
}

// Message for the "ask on WhatsApp" button of an artwork page: title, year
// when known, the catalogue ref and the page URL, so the artist knows the
// exact piece without asking.
export function artworkWhatsappText(
  lang: "es" | "en",
  work: { title: string; year?: number; id: string; url: string }
): string {
  const ref = work.year ? `${work.year}, ref. ${work.id}` : `ref. ${work.id}`;
  return lang === "es"
    ? `Buen día. Me interesa la obra «${work.title}» (${ref}). ¿Podrían enviarme información sobre su costo y disponibilidad?\n${work.url}`
    : `Good day. I am interested in the work “${work.title}” (${ref}). Could you send me information on its cost and availability?\n${work.url}`;
}
