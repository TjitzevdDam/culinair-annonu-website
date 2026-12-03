"use client";

import { useState } from "react";
import type { Dict, Locale } from "@/lib/dict";

export default function ContactForm({
  dict,
  locale = "nl",
  defaultType = "",
}: {
  dict: Dict;
  locale?: Locale;
  defaultType?: string;
}) {
  const t = dict.contactPage.form;
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...data,
          locale,
          page: typeof window !== "undefined" ? window.location.pathname : "",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || "Er ging iets mis. Mail ons via info@culinair-annonu.com.");
        setState("idle");
        return;
      }
      setState("done");
    } catch {
      setError("Er ging iets mis. Mail ons via info@culinair-annonu.com.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-sm border border-gold/40 bg-gradient-to-br from-gold/10 to-transparent p-12 text-center">
        <div className="font-display text-4xl text-cream md:text-5xl">
          {t.thankTitle}
        </div>
        <p className="mt-6 max-w-md text-cream/70">{t.thankBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 text-left">
      <div className="grid gap-6 md:grid-cols-2">
        <Field label={t.firstName} name="firstName" required />
        <Field label={t.lastName} name="lastName" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label={t.email} name="email" type="email" required />
        <Field label={t.phone} name="phone" type="tel" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label={t.company} name="company" />
        <div>
          <label className="mb-3 block text-[11px] uppercase tracking-[0.28em] text-cream/60">
            {t.eventType}
          </label>
          <select
            name="eventType"
            defaultValue={defaultType}
            className="w-full rounded-sm border border-white/10 bg-white/[0.02] px-4 py-3.5 text-cream outline-none transition-colors focus:border-gold/60"
          >
            {t.eventTypeOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-charcoal">
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label={t.guests} name="guests" />
        <Field label={t.date} name="date" />
      </div>
      <div>
        <label className="mb-3 block text-[11px] uppercase tracking-[0.28em] text-cream/60">
          {t.message} <span className="text-gold">*</span>
        </label>
        <textarea
          name="message"
          required
          rows={5}
          placeholder={t.messagePlaceholder}
          className="w-full resize-none rounded-sm border border-white/10 bg-white/[0.02] px-4 py-3.5 text-cream placeholder:text-cream/30 outline-none transition-colors focus:border-gold/60"
        />
      </div>
      <div>
        <label
          htmlFor="source"
          className="mb-3 block text-[11px] uppercase tracking-[0.28em] text-cream/60"
        >
          {t.source} <span className="text-gold">*</span>
        </label>
        <input
          id="source"
          name="source"
          required
          placeholder={t.sourcePlaceholder}
          className="w-full rounded-sm border border-white/10 bg-white/[0.02] px-4 py-3.5 text-cream placeholder:text-cream/30 outline-none transition-colors focus:border-gold/60"
        />
      </div>
      {/* Honeypot tegen bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />

      {error && <p className="text-sm text-red-300">{error}</p>}

      <button
        type="submit"
        disabled={state === "sending"}
        className="group inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-charcoal transition-all duration-500 ease-soft hover:bg-gold-light disabled:opacity-60"
      >
        {state === "sending" ? t.sending : t.submit}
        <span className="transition-transform duration-500 group-hover:translate-x-1">
          →
        </span>
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-3 block text-[11px] uppercase tracking-[0.28em] text-cream/60"
      >
        {label} {required && <span className="text-gold">*</span>}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        required={required}
        className="w-full rounded-sm border border-white/10 bg-white/[0.02] px-4 py-3.5 text-cream outline-none transition-colors focus:border-gold/60"
      />
    </div>
  );
}
