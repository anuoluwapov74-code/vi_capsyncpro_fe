"use client";

import { useState } from "react";
import content from "@/lib/siteContent.json";

const t = content.contactUsPage;
const TO = "support@capsyncpro.com";

type Field = "firstName" | "lastName" | "email" | "company" | "country" | "phone" | "message";
const REQUIRED: Field[] = ["firstName", "lastName", "email", "message"];

/** No contact API exists on the backend, so the form composes an email to support in the visitor's mail app. */
export default function ContactForm() {
  const [v, setV] = useState<Record<Field, string>>({ firstName: "", lastName: "", email: "", company: "", country: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);

  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Partial<Record<Field, string>> = {};
    REQUIRED.forEach((k) => { if (!v[k].trim()) errs[k] = t.fieldRequired; });
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errs.email = t.fieldEmail;
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const lines: string[] = [`Name: ${v.firstName} ${v.lastName}`, `Email: ${v.email}`];
    if (v.company) lines.push(`Company: ${v.company}`);
    if (v.country) lines.push(`Country: ${v.country}`);
    if (v.phone) lines.push(`Phone: ${v.phone}`);
    lines.push("", v.message);
    const href = `mailto:${TO}?subject=${encodeURIComponent(`Website enquiry from ${v.firstName} ${v.lastName}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = href;
    setSent(true);
  };

  const input = (k: Field) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 ${
      errors[k] ? "border-rose-400" : "border-gray-200"
    }`;
  const label = (k: Field, text: string, optional = false) => (
    <label htmlFor={k} className="mb-1.5 block text-xs font-semibold text-gray-700">
      {text} {optional && <span className="font-normal text-gray-400">({t.optional})</span>}
    </label>
  );
  const err = (k: Field) => errors[k] && <p className="mt-1 text-xs text-rose-600">{errors[k]}</p>;

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[2rem] bg-white p-10 text-center shadow-[0_30px_70px_-40px_rgba(37,99,235,0.55)] ring-1 ring-blue-100">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white">
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
        </span>
        <h3 className="mt-5 text-xl font-bold text-gray-900">Your email is ready to send</h3>
        <p className="mt-2 max-w-sm text-sm text-gray-600">
          We opened your email app with your message addressed to {TO}. Press send there and our team will get back to you shortly.
          If nothing opened, email us directly at{" "}
          <a href={`mailto:${TO}`} className="font-semibold text-blue-600 underline">{TO}</a>.
        </p>
        <button onClick={() => setSent(false)} className="mt-6 rounded-full border border-gray-200 px-6 py-2.5 text-sm font-semibold text-gray-700 hover:border-blue-400 hover:text-blue-600">
          {t.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-[2rem] bg-white p-6 shadow-[0_30px_70px_-40px_rgba(37,99,235,0.55)] ring-1 ring-blue-100 sm:p-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>{label("firstName", t.firstName)}<input id="firstName" className={input("firstName")} value={v.firstName} onChange={set("firstName")} autoComplete="given-name" />{err("firstName")}</div>
        <div>{label("lastName", t.lastName)}<input id="lastName" className={input("lastName")} value={v.lastName} onChange={set("lastName")} autoComplete="family-name" />{err("lastName")}</div>
        <div className="sm:col-span-2">{label("email", t.email)}<input id="email" type="email" className={input("email")} value={v.email} onChange={set("email")} autoComplete="email" />{err("email")}</div>
        <div>{label("company", t.company, true)}<input id="company" className={input("company")} value={v.company} onChange={set("company")} autoComplete="organization" /></div>
        <div>{label("country", t.country, true)}<input id="country" className={input("country")} value={v.country} onChange={set("country")} autoComplete="country-name" /></div>
        <div className="sm:col-span-2">{label("phone", t.phone, true)}<input id="phone" type="tel" className={input("phone")} value={v.phone} onChange={set("phone")} autoComplete="tel" /></div>
        <div className="sm:col-span-2">{label("message", t.message)}<textarea id="message" rows={5} className={input("message")} value={v.message} onChange={set("message")} />{err("message")}</div>
      </div>
      {Object.keys(errors).length > 0 && <p className="mt-4 text-sm text-rose-600">{t.errorFields}</p>}
      <button type="submit" className="mt-6 w-full rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500">
        {t.submit}
      </button>
      <p className="mt-4 text-xs text-gray-500">
        {t.privacyNote} <a href="/privacy-policy" className="text-blue-600 underline">{t.privacyLink}</a>
      </p>
    </form>
  );
}
