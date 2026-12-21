import React from "react";
import Link from "next/link";

/* ──────────────────────────────────────────────────────────────
   CapsyncPro site design primitives
   Sections alternate between these tones so pages are never monochrome.
   Light tones get their own dark-mode shade; ink / navy / band stay dark.
   ────────────────────────────────────────────────────────────── */

export type Tone = "white" | "ice" | "lavender" | "mist" | "mint" | "cream" | "slate" | "ink" | "navy" | "plum" | "band" | "sunset";
export type Accent = "blue" | "violet" | "cyan" | "amber" | "emerald" | "rose" | "indigo";

const TONE_BG: Record<Tone, string> = {
  white: "bg-white text-gray-900 dark:bg-[#070b16] dark:text-white",
  ice: "bg-[#eef4ff] text-gray-900 dark:bg-[#0a1226] dark:text-white",
  lavender: "bg-[#f5f3ff] text-gray-900 dark:bg-[#0f0d24] dark:text-white",
  mist: "bg-slate-50 text-gray-900 dark:bg-[#0b0f1c] dark:text-white",
  mint: "bg-[#ecfdf5] text-gray-900",
  cream: "bg-[#fff7ed] text-gray-900",
  slate: "bg-slate-100 text-gray-900",
  ink: "bg-[#05070f] text-white",
  plum: "bg-[#150a2b] text-white",
  sunset: "bg-[linear-gradient(120deg,#7c3aed_0%,#db2777_52%,#f97316_100%)] text-white",
  navy: "bg-[#0a1433] text-white",
  band: "bg-[linear-gradient(120deg,#1d4ed8_0%,#4338ca_48%,#0e7490_100%)] text-white",
};

export const isDarkTone = (t: Tone) => t === "ink" || t === "navy" || t === "plum" || t === "band" || t === "sunset";

type SectionProps = {
  tone?: Tone;
  id?: string;
  className?: string;
  container?: string;
  decor?: "none" | "grid" | "glow" | "both";
  children: React.ReactNode;
};

export function Section({
  tone = "white",
  id,
  className = "",
  container = "max-w-7xl",
  decor = "none",
  children,
}: SectionProps) {
  const dark = isDarkTone(tone);
  const showGrid = decor === "grid" || decor === "both";
  const showGlow = decor === "glow" || decor === "both";
  return (
    <section id={id} className={`relative overflow-hidden py-16 lg:py-24 ${TONE_BG[tone]} ${className}`}>
      {showGrid &&
        (dark ? (
          <div aria-hidden className="cs-grid-dark pointer-events-none absolute inset-0" />
        ) : (
          <>
            <div aria-hidden className="cs-grid-light pointer-events-none absolute inset-0 dark:hidden" />
            <div aria-hidden className="cs-grid-dark pointer-events-none absolute inset-0 hidden dark:block" />
          </>
        ))}
      {showGlow && <Glows tone={tone} />}
      <div className={`relative mx-auto ${container} px-4 sm:px-6 lg:px-8`}>{children}</div>
    </section>
  );
}

/** Soft colour blooms; different palette per tone so neighbouring sections differ. */
export function Glows({ tone = "ink" }: { tone?: Tone }) {
  if (tone === "plum") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="cs-drift absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-fuchsia-600/25 blur-[130px]" />
        <div className="cs-drift-slow absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-violet-600/30 blur-[130px]" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-400/10 blur-[100px]" />
      </div>
    );
  }
  if (tone === "sunset") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="cs-drift absolute -left-24 -top-24 h-96 w-96 rounded-full bg-amber-300/35 blur-[110px]" />
        <div className="cs-drift-slow absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-violet-500/35 blur-[120px]" />
        <div className="absolute inset-0 cs-dots-dark opacity-40" />
      </div>
    );
  }
  if (tone === "band") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="cs-drift absolute -left-24 -top-24 h-96 w-96 rounded-full bg-cyan-300/30 blur-[110px]" />
        <div className="cs-drift-slow absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-fuchsia-400/25 blur-[120px]" />
        <div className="absolute inset-0 cs-dots-dark opacity-40" />
      </div>
    );
  }
  if (isDarkTone(tone)) {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="cs-drift absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-blue-600/25 blur-[130px]" />
        <div className="cs-drift-slow absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-violet-600/20 blur-[130px]" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />
      </div>
    );
  }
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -left-32 -top-24 h-80 w-80 rounded-full bg-blue-300/30 blur-[110px] dark:bg-blue-600/15" />
      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-violet-300/30 blur-[110px] dark:bg-violet-600/15" />
    </div>
  );
}

/* ── Eyebrow pill ── */
const EYEBROW_LIGHT: Record<Accent, string> = {
  blue: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-400/20",
  violet: "bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-500/10 dark:text-violet-300 dark:ring-violet-400/20",
  cyan: "bg-cyan-50 text-cyan-700 ring-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-300 dark:ring-cyan-400/20",
  amber: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/20",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20",
  rose: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-400/20",
  indigo: "bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-400/20",
};
const EYEBROW_DARK: Record<Accent, string> = {
  blue: "bg-blue-400/10 text-blue-200 ring-blue-300/25",
  violet: "bg-violet-400/10 text-violet-200 ring-violet-300/25",
  cyan: "bg-cyan-400/10 text-cyan-200 ring-cyan-300/25",
  amber: "bg-amber-400/10 text-amber-200 ring-amber-300/25",
  emerald: "bg-emerald-400/10 text-emerald-200 ring-emerald-300/25",
  rose: "bg-rose-400/10 text-rose-200 ring-rose-300/25",
  indigo: "bg-indigo-400/10 text-indigo-200 ring-indigo-300/25",
};
const DOT: Record<Accent, string> = {
  blue: "bg-blue-500", violet: "bg-violet-500", cyan: "bg-cyan-400", amber: "bg-amber-400",
  emerald: "bg-emerald-400", rose: "bg-rose-400", indigo: "bg-indigo-400",
};

export function Eyebrow({ children, accent = "blue", dark = false }: { children: React.ReactNode; accent?: Accent; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ring-1 ring-inset ${
        dark ? EYEBROW_DARK[accent] : EYEBROW_LIGHT[accent]
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${DOT[accent]}`} />
      {children}
    </span>
  );
}

/* ── Section heading ── */
type HeadingProps = {
  eyebrow?: string;
  accent?: Accent;
  title: React.ReactNode;
  highlight?: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
  highlightClass?: string;
};

export function SectionHeading({ eyebrow, accent = "blue", title, highlight, subtitle, align = "center", dark = false, className = "", highlightClass }: HeadingProps) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && (
        <div className={`mb-4 flex ${center ? "justify-center" : ""}`}>
          <Eyebrow accent={accent} dark={dark}>{eyebrow}</Eyebrow>
        </div>
      )}
      <h2 className={`text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.85rem] ${dark ? "text-white" : "text-gray-900 dark:text-white"}`}>
        {title}
        {highlight && (
          <>
            {" "}
            <span className={highlightClass ?? (dark ? "cs-text-aurora" : "cs-text-ocean")}>{highlight}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-[15px] leading-relaxed lg:text-lg ${dark ? "text-slate-300" : "text-gray-600 dark:text-slate-400"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ── Buttons ── */
const Arrow = () => (
  <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
  </svg>
);

export function PrimaryButton({ href, children, arrow = true, className = "" }: { href: string; children: React.ReactNode; arrow?: boolean; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-500/35 ${className}`}
    >
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function GhostButton({ href, children, dark = false, className = "" }: { href: string; children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
        dark
          ? "border border-white/20 bg-white/5 text-white backdrop-blur hover:border-white/40 hover:bg-white/10"
          : "border border-gray-300 bg-white text-gray-800 hover:border-blue-500 hover:text-blue-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-blue-400 dark:hover:text-blue-300"
      } ${className}`}
    >
      {children}
    </Link>
  );
}

/* ── Inner-page hero ── */
type PageHeroProps = {
  eyebrow?: string;
  accent?: Accent;
  title: React.ReactNode;
  highlight?: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode; // actions
  variant?: "aurora" | "light";
  meta?: React.ReactNode;
};

export function PageHero({ eyebrow, accent = "cyan", title, highlight, subtitle, children, variant = "aurora", meta }: PageHeroProps) {
  const dark = variant === "aurora";
  return (
    <section
      className={`relative overflow-hidden ${
        dark ? "bg-[#050816] text-white" : "bg-[#eef4ff] text-gray-900 dark:bg-[#0a1226] dark:text-white"
      }`}
    >
      {dark ? (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="cs-drift absolute -left-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-blue-600/35 blur-[130px]" />
          <div className="cs-drift-slow absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-violet-600/30 blur-[130px]" />
          <div className="absolute bottom-[-10rem] left-1/3 h-80 w-[40rem] rounded-full bg-cyan-500/15 blur-[120px]" />
          <div className="cs-grid-dark absolute inset-0" />
        </div>
      ) : (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-32 h-96 w-96 rounded-full bg-blue-300/40 blur-[120px] dark:bg-blue-600/20" />
          <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-violet-300/35 blur-[120px] dark:bg-violet-600/15" />
          <div className="cs-grid-light absolute inset-0 dark:hidden" />
          <div className="cs-grid-dark absolute inset-0 hidden dark:block" />
        </div>
      )}
      <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-14 text-center sm:px-6 lg:pb-24 lg:pt-20">
        {eyebrow && (
          <div className="cs-rise mb-5 flex justify-center">
            <Eyebrow accent={accent} dark={dark}>{eyebrow}</Eyebrow>
          </div>
        )}
        <h1
          className={`cs-rise text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[4rem] ${dark ? "text-white" : "text-gray-900 dark:text-white"}`}
          style={{ animationDelay: "80ms" }}
        >
          {title}
          {highlight && (
            <>
              {" "}
              <span className={dark ? "cs-text-aurora" : "cs-text-ocean"}>{highlight}</span>
            </>
          )}
        </h1>
        {subtitle && (
          <p
            className={`cs-rise mx-auto mt-5 max-w-2xl text-base leading-relaxed lg:text-lg ${dark ? "text-slate-300" : "text-gray-600 dark:text-slate-400"}`}
            style={{ animationDelay: "160ms" }}
          >
            {subtitle}
          </p>
        )}
        {children && (
          <div className="cs-rise mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
            {children}
          </div>
        )}
        {meta && <div className="cs-rise mt-6" style={{ animationDelay: "300ms" }}>{meta}</div>}
      </div>
      {dark && <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />}
    </section>
  );
}

/* ── Icon chip (coloured rounded square) ── */
const CHIP: Record<Accent, string> = {
  blue: "bg-gradient-to-br from-blue-500 to-blue-700 shadow-blue-600/30",
  violet: "bg-gradient-to-br from-violet-500 to-purple-700 shadow-violet-600/30",
  cyan: "bg-gradient-to-br from-cyan-400 to-sky-600 shadow-cyan-500/30",
  amber: "bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-500/30",
  emerald: "bg-gradient-to-br from-emerald-400 to-teal-600 shadow-emerald-500/30",
  rose: "bg-gradient-to-br from-rose-400 to-pink-600 shadow-rose-500/30",
  indigo: "bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-indigo-600/30",
};

export function IconChip({ accent = "blue", children, size = "md" }: { accent?: Accent; children: React.ReactNode; size?: "sm" | "md" | "lg" }) {
  const s = size === "sm" ? "h-9 w-9 rounded-lg" : size === "lg" ? "h-14 w-14 rounded-2xl" : "h-11 w-11 rounded-xl";
  return <div className={`inline-flex shrink-0 items-center justify-center text-white shadow-lg ${s} ${CHIP[accent]}`}>{children}</div>;
}

export const ACCENT_CYCLE: Accent[] = ["blue", "violet", "cyan", "amber", "emerald", "rose", "indigo"];
