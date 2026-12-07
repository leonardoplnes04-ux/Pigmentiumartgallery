import { test } from "node:test";
import assert from "node:assert/strict";
import { toContactLead } from "./acquireLead.ts";

const base = { name: "  Ana Pérez ", email: " ana@correo.com ", phone: "", artwork: "", message: "" };

test("motives map to the contact interests Convex accepts", () => {
  assert.equal(toContactLead({ ...base, motive: "cost" }, "es").interest, "purchase");
  assert.equal(toContactLead({ ...base, motive: "visit" }, "es").interest, "purchase");
  assert.equal(toContactLead({ ...base, motive: "exhibition" }, "es").interest, "exhibition");
  assert.equal(toContactLead({ ...base, motive: "commission" }, "es").interest, "commission");
});

test("an empty message becomes a sentence of at least 10 characters", () => {
  for (const motive of ["cost", "visit", "exhibition", "commission"]) {
    for (const lang of ["es", "en"]) {
      const lead = toContactLead({ ...base, motive }, lang);
      assert.ok(lead.message.length >= 10, `${motive}/${lang}`);
    }
  }
  assert.equal(
    toContactLead({ ...base, motive: "cost" }, "es").message,
    "Solicitud de costo y disponibilidad."
  );
});

test("a visit request says so even with a custom message", () => {
  assert.equal(
    toContactLead({ ...base, motive: "visit", message: "Me interesa Nebulosa 1" }, "es").message,
    "Solicitud de visita con cita. Me interesa Nebulosa 1"
  );
  assert.equal(
    toContactLead({ ...base, motive: "visit", message: "" }, "en").message,
    "Visit request by appointment."
  );
});

test("fields are trimmed and the honeypot/image stay empty", () => {
  const lead = toContactLead({ ...base, motive: "cost", artwork: " Nebulosa 1 " }, "es");
  assert.equal(lead.name, "Ana Pérez");
  assert.equal(lead.email, "ana@correo.com");
  assert.equal(lead.artwork, "Nebulosa 1");
  assert.equal(lead.artworkImage, "");
  assert.equal(lead.website, "");
});
