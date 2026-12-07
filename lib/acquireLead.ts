// Turns the "Tarjeta de respuesta" on /como-adquirir-obra into the lead shape
// the existing Convex `leads.submit` accepts (same as the /contacto form), so
// no backend change is needed. No imports: Node runs its tests directly
// (lib/acquireLead.test.mjs).

export type AcquireMotive = "cost" | "visit" | "exhibition" | "commission";
export const ACQUIRE_MOTIVES: AcquireMotive[] = ["cost", "visit", "exhibition", "commission"];

export interface AcquireForm {
  name: string;
  email: string;
  phone: string;
  artwork: string;
  motive: AcquireMotive;
  message: string;
}

const INTEREST: Record<AcquireMotive, "purchase" | "exhibition" | "commission"> = {
  cost: "purchase",
  visit: "purchase",
  exhibition: "exhibition",
  commission: "commission",
};

// Used when the visitor leaves the message empty (Convex asks for >= 10 chars).
const DEFAULT_MESSAGE: Record<"es" | "en", Record<AcquireMotive, string>> = {
  es: {
    cost: "Solicitud de costo y disponibilidad.",
    visit: "Solicitud de visita con cita.",
    exhibition: "Propuesta de exposición o colaboración.",
    commission: "Propuesta de encargo.",
  },
  en: {
    cost: "Request for cost and availability.",
    visit: "Visit request by appointment.",
    exhibition: "Exhibition or collaboration proposal.",
    commission: "Commission proposal.",
  },
};

export function toContactLead(form: AcquireForm, lang: "es" | "en") {
  const own = form.message.trim();
  const fallback = DEFAULT_MESSAGE[lang][form.motive];
  // A visit shares the "purchase" interest, so the message carries the intent.
  const message = form.motive === "visit" && own ? `${fallback} ${own}` : own || fallback;
  return {
    name: form.name.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    interest: INTEREST[form.motive],
    artwork: form.artwork.trim(),
    artworkImage: "",
    message,
    website: "",
  };
}
