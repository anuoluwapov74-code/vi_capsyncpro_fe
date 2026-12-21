import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Accent } from "./ui";

/** Shared page blocks for the CapsyncPro marketing pages. Server-safe. */

export const Ico = ({ d, className = "h-5 w-5" }: { d: string; className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

export const ICONS = {
  check: "M5 13l4 4L19 7",
  users: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  bolt: "M13 10V3L4 14h7v7l9-11h-7z",
  shield: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  book: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  pie: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z",
  chart: "M3 17l6-6 4 4 8-8M14 7h7v7",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  wallet: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
  coins: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  swap: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4",
  globe: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  clock: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  layers: "M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5M3 16l9 5 9-5",
  repeat: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  gem: "M6 3h12l4 6-10 12L2 9l4-6z M2 9h20",
  star: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
  award: "M12 15a7 7 0 100-14 7 7 0 000 14zm0 0l-4 6 1-5m3-1l4 6-1-5",
  crown: "M5 16L3 6l5.5 4L12 4l3.5 6L21 6l-2 10H5zm0 0v3h14v-3",
  mail: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  headset: "M18 10a6 6 0 10-12 0v4m12-4v4m0 0a2 2 0 01-2 2h-1m3-2h1a1 1 0 001-1v-2a1 1 0 00-1-1h-1M6 14H5a1 1 0 01-1-1v-2a1 1 0 011-1h1m0 4v-4",
  bank: "M3 10l9-6 9 6M5 10v8m4-8v8m6-8v8m4-8v8M3 21h18",
  heart: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
  home: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  plane: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8",
  sparkles: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
} as const;

/** Rounded photo with a coloured glow behind it. */
export function Photo({
  src,
  alt,
  glow = "from-blue-500/40 via-violet-500/30 to-cyan-400/30",
  className = "aspect-[4/3]",
  children,
  priority = false,
}: {
  src: string;
  alt: string;
  glow?: string;
  className?: string;
  children?: React.ReactNode;
  priority?: boolean;
}) {
  return (
    <div className="relative">
      <div aria-hidden className={`absolute inset-6 rounded-[2rem] bg-gradient-to-tr ${glow} blur-3xl`} />
      <div className={`relative overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(15,23,42,0.55)] ${className}`}>
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" priority={priority} />
      </div>
      {children}
    </div>
  );
}

const CHECK_TONE: Record<Accent, string> = {
  blue: "bg-blue-100 text-blue-600",
  violet: "bg-violet-100 text-violet-600",
  cyan: "bg-cyan-100 text-cyan-700",
  amber: "bg-amber-100 text-amber-600",
  emerald: "bg-emerald-100 text-emerald-600",
  rose: "bg-rose-100 text-rose-600",
  indigo: "bg-indigo-100 text-indigo-600",
};

export function CheckList({ items, accent = "blue", dark = false, className = "" }: { items: React.ReactNode[]; accent?: Accent; dark?: boolean; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${dark ? "bg-white/10 text-emerald-300" : CHECK_TONE[accent]}`}>
            <Ico d={ICONS.check} className="h-3.5 w-3.5" />
          </span>
          <span className={`text-[15px] leading-relaxed ${dark ? "text-slate-300" : "text-gray-700"}`}>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** Small pill placed over photos / heroes. */
export function FloatChip({ icon, label, value, className = "", tone = "from-emerald-400 to-teal-600" }: { icon: string; label: string; value: string; className?: string; tone?: string }) {
  return (
    <div className={`absolute hidden rounded-2xl border border-white/60 bg-white/95 px-4 py-3 shadow-xl shadow-slate-900/15 backdrop-blur sm:block ${className}`}>
      <div className="flex items-center gap-3">
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-white ${tone}`}>
          <Ico d={icon} className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">{label}</p>
          <p className="text-sm font-semibold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
}

/** Dark "start in 3 steps" card used at the bottom of the Why pages. */
export function StartCard({
  title,
  highlight,
  sub,
  steps,
  cta,
  href = "/register",
  note,
}: {
  title: string;
  highlight: string;
  sub: string;
  steps: string[];
  cta: string;
  href?: string;
  note?: string;
}) {
  const chips = ["from-blue-500 to-blue-700", "from-violet-500 to-purple-700", "from-emerald-400 to-teal-600"];
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-[#05070f] px-6 py-12 text-white shadow-[0_40px_100px_-40px_rgba(29,78,216,0.65)] sm:px-10 lg:px-16 lg:py-16">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="cs-drift absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue-600/40 blur-[120px]" />
            <div className="cs-drift-slow absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-fuchsia-600/30 blur-[120px]" />
            <div className="cs-grid-dark absolute inset-0" />
          </div>
          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-14">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                {title} <span className="cs-text-aurora">{highlight}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-slate-300 lg:mx-0">{sub}</p>
              <Link
                href={href}
                className="group relative mt-8 inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-blue-600 px-9 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-8px_rgba(37,99,235,0.8)] transition-all hover:-translate-y-0.5 hover:bg-blue-500"
              >
                <span aria-hidden className="cs-shine absolute inset-0" />
                <span className="relative">{cta}</span>
                <Ico d="M13 7l5 5m0 0l-5 5m5-5H6" className="relative h-4 w-4" />
              </Link>
            </div>
            <ol className="space-y-3">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br font-mono text-sm font-bold text-white ${chips[i % 3]}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] font-medium text-white">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          {note && <p className="relative mt-10 border-t border-white/[0.08] pt-6 text-xs leading-relaxed text-slate-500">{note}</p>}
        </div>
      </div>
    </section>
  );
}

/** Breadcrumb row shown inside dark page heroes. */
export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
      {items.map((c, i) => (
        <React.Fragment key={c.label}>
          {i > 0 && <span className="text-slate-600">/</span>}
          {c.href ? (
            <Link href={c.href} className="hover:text-white">
              {c.label}
            </Link>
          ) : (
            <span className="font-medium text-white">{c.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

/** Dark split hero with copy on the left and a photo on the right. */
export function SplitHero({
  crumbs,
  title,
  highlight,
  tail,
  subtitle,
  children,
  image,
  imageAlt,
  chips,
  footnote,
}: {
  crumbs: { label: string; href?: string }[];
  title: string;
  highlight: string;
  tail?: string;
  subtitle: string;
  children?: React.ReactNode;
  image: string;
  imageAlt: string;
  chips?: React.ReactNode;
  footnote?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#050816] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="cs-drift absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-blue-600/35 blur-[140px]" />
        <div className="cs-drift-slow absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-fuchsia-600/25 blur-[140px]" />
        <div className="absolute bottom-[-12rem] left-1/4 h-80 w-[40rem] rounded-full bg-cyan-500/15 blur-[130px]" />
        <div className="cs-grid-dark absolute inset-0" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8 lg:pb-24 lg:pt-14">
        <div>
          <div className="cs-rise">
            <Crumbs items={crumbs} />
          </div>
          <h1 className="cs-rise mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]" style={{ animationDelay: "80ms" }}>
            {title} <span className="cs-text-aurora">{highlight}</span>
            {tail && (
              <>
                <br />
                <span className="text-white">{tail}</span>
              </>
            )}
          </h1>
          <p className="cs-rise mt-5 max-w-xl text-base leading-relaxed text-slate-300 lg:text-lg" style={{ animationDelay: "160ms" }}>
            {subtitle}
          </p>
          {children && (
            <div className="cs-rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
              {children}
            </div>
          )}
          {footnote && <div className="cs-rise mt-6 text-xs text-slate-500" style={{ animationDelay: "300ms" }}>{footnote}</div>}
        </div>
        <div className="cs-rise relative" style={{ animationDelay: "200ms" }}>
          <Photo src={image} alt={imageAlt} className="aspect-[5/4]" priority />
          {chips}
        </div>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
    </section>
  );
}
