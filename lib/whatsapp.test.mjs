import { test } from "node:test";
import assert from "node:assert/strict";
import { whatsappUrl, artworkWhatsappText } from "./whatsapp.ts";

test("whatsappUrl without text opens a blank chat", () => {
  assert.equal(whatsappUrl("528126905176"), "https://wa.me/528126905176");
  assert.equal(whatsappUrl("528126905176", "  "), "https://wa.me/528126905176");
});

test("whatsappUrl pre-fills the message, URL-encoded", () => {
  assert.equal(
    whatsappUrl("528126905176", "Hola, ¿precio?"),
    "https://wa.me/528126905176?text=Hola%2C%20%C2%BFprecio%3F"
  );
});

test("artworkWhatsappText names the work, its ref and its page (es)", () => {
  assert.equal(
    artworkWhatsappText("es", { title: "Aviario I", year: 2019, id: "obra-07", url: "https://segundoplanes.com/obra/obra-07" }),
    "Buen día. Me interesa la obra «Aviario I» (2019, ref. obra-07). ¿Podrían enviarme información sobre su costo y disponibilidad?\nhttps://segundoplanes.com/obra/obra-07"
  );
});

test("artworkWhatsappText works without a year (en)", () => {
  assert.equal(
    artworkWhatsappText("en", { title: "Untitled", id: "obra-90", url: "https://segundoplanes.com/en/works/obra-90" }),
    "Good day. I am interested in the work “Untitled” (ref. obra-90). Could you send me information on its cost and availability?\nhttps://segundoplanes.com/en/works/obra-90"
  );
});
