# Cómo adquirir obra A2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax. No commits: the owner gives the commit/deploy signal.

**Goal:** Ship the approved A2 design of `/como-adquirir-obra` (+ `/en/how-to-acquire-artwork`) with a working lead form and four entry links.

**Architecture:** New `components/AcquirePage.tsx` renders `topicPages.acquire` in the A2 composition; `TopicRoute` uses it for `acquire`. Form logic lives in pure `lib/acquireLead.ts` (tested) and posts to the existing Convex `leads.submit`. New UI copy goes into `data/topicPages.ts` (`acquireUi`).

**Tech Stack:** Next.js 15, React 19, Tailwind (site tokens), Convex client, node:test.

**Spec:** `docs/superpowers/specs/2026-12-07-como-adquirir-a2-design.md` (prototype `prototipos/como-adquirir/a2-invitacion.html`).

## Global Constraints
- Approved copy is not edited; new copy is formal (usted / impersonal), ES + EN.
- Never "no public price"; never claims about certificate, shipping, returns, payment, invoicing.
- Site tokens only (`bg-background`, `text-ink`, `border-line`, `text-muted`), Fraunces + Inter, dark mode works.
- No Convex/backend change.

## Review Focus
- Empty message → still accepted (default sentence ≥10 chars per motive). Test in Task 1.
- Motive "visit" maps to `purchase` and the message says it is a visit request. Test in Task 1.
- Invalid email / short name block submission with visible errors (reuse `validateLead`). Test in Task 1.
- Convex unavailable → error state with mailto fallback (manual check, Task 2).
- Mobile: sticky action bar does not cover the global ContactDock twice (dock hidden on this path). Check in Task 3.

---

### Task 1: Lead mapping (`lib/acquireLead.ts`)
**Files:** Create `lib/acquireLead.ts`, `lib/acquireLead.test.mjs`
**Interfaces — Produces:**
- `type AcquireMotive = "cost" | "visit" | "exhibition" | "commission"`
- `toContactLead(form: { name; email; phone; artwork; motive: AcquireMotive; message }, lang: "es"|"en"): ContactLead-shaped object` (fields name, email, phone, interest, artwork, artworkImage: "", message, website: "")
- Mapping: cost→purchase, visit→purchase, exhibition→exhibition, commission→commission. Empty message → default sentence per motive (ES/EN). Visit with message → prefix "Solicitud de visita con cita. " / "Visit request by appointment. ".
- [ ] Tests: mapping per motive; empty message default length ≥ 10; visit prefix; whitespace trimmed.
- [ ] Implement (no imports, so node runs it), run `npm test`.

### Task 2: `AcquirePage` + form
**Files:** Create `components/AcquirePage.tsx`, `components/AcquireForm.tsx`; modify `components/pages/TopicRoute.tsx`, `data/topicPages.ts` (`acquireUi` copy), `lib/routes.ts` only if needed.
- Form uses `toContactLead` + `validateLead`, honeypot, states idle/sending/success/error (mailto fallback via `buildLeadEmail`/`mailtoUrl`), `track("generate_lead", { method: "acquire_form", interest, motive })`.
- Page sections per spec; FAQ as `<details>`; sticky TOC with IntersectionObserver; mobile bar.
- [ ] `npx tsc --noEmit`, `npm test`; check in Chrome ES/EN, light/dark, 375 px.

### Task 3: Entry links
**Files:** `components/Header.tsx` (menu item), `components/InquireBlock.tsx` (link «¿Cómo adquirir esta obra?»), catalog intro (`components/CatalogPage.tsx`), `components/ContactPage.tsx` (link to process), `components/ContactDock.tsx` (hide on acquire path), `data/translations.ts` labels.
- [ ] Links localized via `href()`; `npm test`; `node scripts/url-inventory.mjs` not required (no route change). Visual check desktop + mobile menu.
