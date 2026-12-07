"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { api } from "@/convex/_generated/api";
import { getConvex } from "@/lib/convexClient";
import { track } from "@/lib/analytics";
import { artist } from "@/data/artist";
import { site } from "@/data/site";
import { acquireUi } from "@/data/topicPages";
import { useLanguage } from "@/hooks/useLanguage";
import { ACQUIRE_MOTIVES, toContactLead, type AcquireForm as Form, type AcquireMotive } from "@/lib/acquireLead";
import { buildLeadEmail, mailtoUrl, validateLead } from "@/lib/contact";

type Status = "idle" | "sending" | "success" | "error";

const EMPTY: Form = { name: "", email: "", phone: "", artwork: "", motive: "cost", message: "" };

const input =
  "w-full border border-line bg-background px-3.5 py-3 text-base text-ink placeholder:text-muted/80 transition-colors hover:border-ink/30 focus:border-ink focus:outline-none";
const labelCls = "text-[0.8rem] font-medium text-ink/75";

// "Tarjeta de respuesta" of /como-adquirir-obra. Saves to the same Convex
// `leads.submit` as /contacto (lib/acquireLead.ts maps the motives), so the
// artist gets the same notification email.
export default function AcquireForm() {
  const { language, pick } = useLanguage();
  const f = acquireUi.form;
  const id = useId();
  const [form, setForm] = useState<Form>(EMPTY);
  const [website, setWebsite] = useState(""); // honeypot
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const doneRef = useRef<HTMLDivElement>(null);
  // The confirmation is shorter than the form: keep it in view so the page does not jump.
  useEffect(() => {
    if (status === "success") doneRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [status]);

  const lead = { ...toContactLead(form, language), website };
  const errors = validateLead(lead);
  const show = (k: "name" | "email") => tried && errors[k];
  const mail = buildLeadEmail(lead, site.name);

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTried(true);
    if (errors.name || errors.email) {
      document.getElementById(`${id}-${errors.name ? "name" : "email"}`)?.focus();
      return;
    }
    if (status === "sending") return;
    if (website.trim()) {
      setStatus("success");
      return;
    }
    setStatus("sending");
    try {
      const convex = getConvex();
      if (!convex) throw new Error("convex_not_configured");
      await convex.mutation(api.leads.submit, {
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        interest: lead.interest,
        artwork: lead.artwork,
        artworkImage: "",
        message: lead.message,
        lang: language,
      });
      track("generate_lead", { method: "acquire_form", interest: lead.interest, motive: form.motive });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div ref={doneRef} className="bg-white p-6 text-[#1e1e1e] sm:p-10 dark:bg-[#232323] dark:text-ink" role="status">
        <p className="font-serif text-2xl">{pick(f.successTitle)}</p>
        <p className="mt-3 text-muted">{pick(f.successBody)}</p>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY);
            setTried(false);
            setStatus("idle");
          }}
          className="mt-6 text-sm underline underline-offset-4"
        >
          {pick(f.another)}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="bg-white p-6 text-[#1e1e1e] sm:p-10 dark:bg-[#232323] dark:text-ink">
      <h3 className="font-serif text-2xl">{pick(f.title)}</h3>
      <p className="mb-6 mt-1 text-sm text-muted">{pick(f.hint)}</p>

      <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-name`} className={labelCls}>{pick(f.name)}</label>
          <input
            id={`${id}-name`}
            autoComplete="name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder={pick(f.namePh)}
            aria-invalid={show("name") ? true : undefined}
            aria-describedby={show("name") ? `${id}-name-err` : undefined}
            className={`${input} ${show("name") ? "border-red-700 dark:border-red-400" : ""}`}
          />
          {show("name") && <p id={`${id}-name-err`} className="text-sm text-red-700 dark:text-red-400">{pick(f.errName)}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-email`} className={labelCls}>{pick(f.email)}</label>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder={pick(f.emailPh)}
            aria-invalid={show("email") ? true : undefined}
            aria-describedby={show("email") ? `${id}-email-err` : undefined}
            className={`${input} ${show("email") ? "border-red-700 dark:border-red-400" : ""}`}
          />
          {show("email") && <p id={`${id}-email-err`} className="text-sm text-red-700 dark:text-red-400">{pick(f.errEmail)}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-phone`} className={labelCls}>
            {pick(f.phone)} <span className="font-normal text-muted">({pick(f.optional)})</span>
          </label>
          <input id={`${id}-phone`} type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder={pick(f.phonePh)} className={input} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-artwork`} className={labelCls}>
            {pick(f.artwork)} <span className="font-normal text-muted">({pick(f.optional)})</span>
          </label>
          <input id={`${id}-artwork`} value={form.artwork} onChange={(e) => set("artwork", e.target.value)} placeholder={pick(f.artworkPh)} className={input} />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className={labelCls}>{pick(f.motive)}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {ACQUIRE_MOTIVES.map((m: AcquireMotive) => (
              <label key={m} className="cursor-pointer">
                <input
                  type="radio"
                  name={`${id}-motive`}
                  value={m}
                  checked={form.motive === m}
                  onChange={() => set("motive", m)}
                  className="peer sr-only"
                />
                <span className="inline-block border border-line bg-background px-4 py-2.5 text-sm transition-colors hover:border-ink/30 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-background peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                  {pick(f.motives[m])}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor={`${id}-msg`} className={labelCls}>
            {pick(f.message)} <span className="font-normal text-muted">({pick(f.optional)})</span>
          </label>
          <textarea
            id={`${id}-msg`}
            rows={4}
            maxLength={1900}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            placeholder={pick(f.messagePh)}
            className={`${input} resize-y`}
          />
        </div>

        {/* Honeypot: hidden from people, filled by naive bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </label>
        </div>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-muted">{pick(f.privacy)}</p>

      {status === "error" && (
        <p className="mt-4 text-sm text-red-700 dark:text-red-400" role="alert">
          {pick(f.sendError)}{" "}
          <a href={mailtoUrl(artist.email, mail.subject, mail.body)} className="underline underline-offset-4">
            {pick(f.openMail)}
          </a>
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <span className="text-sm text-muted">{pick(acquireUi.heroNote)}</span>
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full bg-ink px-7 py-3.5 text-xs font-medium uppercase tracking-widest text-background transition hover:opacity-85 disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? pick(f.sending) : pick(f.submit)}
        </button>
      </div>
    </form>
  );
}
