"use client";

import { useState, useTransition } from "react";
import type { Locale } from "@/i18n/config";
import type { SiteContent } from "@/content/site";

type LeadFormProps = {
  locale: Locale;
  sourcePage: string;
  content: SiteContent;
  services: string[];
};

type FormState = "idle" | "success" | "error";

export default function LeadForm({ locale, sourcePage, content, services }: LeadFormProps) {
  const [state, setState] = useState<FormState>("idle");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      firstName: String(formData.get("firstName") || ""),
      lastName: String(formData.get("lastName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      service: String(formData.get("service") || ""),
      message: String(formData.get("message") || ""),
      consent: formData.get("consent") === "on",
      company: String(formData.get("company") || ""),
      language: locale,
      sourcePage,
    };

    startTransition(async () => {
      setState("idle");
      try {
        const response = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        setState("success");
        form.reset();
      } catch {
        setState("error");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      <div className="hidden">
        <label htmlFor="company">{content.form.honeypot}</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label={content.form.firstName} name="firstName" required />
        <Field label={content.form.lastName} name="lastName" required />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label={content.form.email} name="email" type="email" required />
        <Field label={content.form.phone} name="phone" type="tel" />
      </div>

      <label className="grid gap-2 text-sm font-semibold text-cyan-950" htmlFor="service">
        {content.form.service}
        <select
          id="service"
          name="service"
          required
          className="min-h-12 rounded-[8px] border border-cyan-950/12 bg-white px-3 text-base font-normal text-slate-800 outline-none transition-colors focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
        >
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm font-semibold text-cyan-950" htmlFor="message">
        {content.form.message}
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="min-h-36 rounded-[8px] border border-cyan-950/12 bg-white px-3 py-3 text-base font-normal text-slate-800 outline-none transition-colors focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
        />
      </label>

      <label className="flex cursor-pointer gap-3 rounded-[8px] border border-cyan-950/10 bg-cyan-50/60 p-3 text-sm leading-6 text-slate-700">
        <input
          name="consent"
          type="checkbox"
          required
          className="mt-1 h-5 w-5 shrink-0 rounded border-cyan-900/20 text-cyan-700 focus:ring-4 focus:ring-cyan-100"
        />
        <span>{content.form.consent}</span>
      </label>

      <button
        type="submit"
        disabled={isPending}
        className="min-h-12 cursor-pointer rounded-[8px] bg-cyan-950 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-200 disabled:cursor-wait disabled:opacity-70"
      >
        {isPending ? `${content.form.submit}...` : content.form.submit}
      </button>

      <div aria-live="polite" className="min-h-6 text-sm font-medium">
        {state === "success" && <p className="text-emerald-700">{content.form.success}</p>}
        {state === "error" && <p className="text-red-700">{content.form.error}</p>}
      </div>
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
    <label className="grid gap-2 text-sm font-semibold text-cyan-950" htmlFor={name}>
      {label}
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="min-h-12 rounded-[8px] border border-cyan-950/12 bg-white px-3 text-base font-normal text-slate-800 outline-none transition-colors focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
      />
    </label>
  );
}
