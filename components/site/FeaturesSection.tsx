import React from "react";
import Link from "next/link";
import { Section, SectionHeading, IconChip, type Accent } from "./ui";

const I = (d: string) => (
  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const features: { title: string; description: string; accent: Accent; icon: string; tint: string }[] = [
  {
    title: "Transparent Options Copying",
    description:
      "See exactly what you're mirroring—ticker, strategy, side (call/put), strike, expiry, entry/exit premium, size, and timestamps—plus a clear history of each leader's performance and drawdowns.",
    accent: "blue",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    tint: "bg-gradient-to-br from-blue-50 via-white to-sky-50 dark:from-blue-500/10 dark:via-transparent dark:to-sky-500/5",
  },
  {
    title: "Advanced Tools for Contracts",
    description:
      "Dial in risk before you copy: per-trade caps, %-of-equity allocation, max contracts, slippage guard, chain filters, and auto-hedge toggles for volatile names.",
    accent: "violet",
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    tint: "bg-gradient-to-br from-violet-50 to-white dark:from-violet-500/10 dark:to-transparent",
  },
  {
    title: "Innovative Execution for Multi-Legs",
    description:
      "Copy complex structures as a unit: verticals, calendars, iron condors, butterflies. We sync legs, preserve ratios, and apply best-effort routing.",
    accent: "cyan",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    tint: "bg-gradient-to-br from-cyan-50 to-white dark:from-cyan-500/10 dark:to-transparent",
  },
  {
    title: "Trader-Centric Support",
    description:
      "Human help when it matters—real people on chat, phone, and email for account linking, order settings, and contract-specific questions.",
    accent: "rose",
    icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
    tint: "bg-gradient-to-br from-rose-50 to-white dark:from-rose-500/10 dark:to-transparent",
  },
  {
    title: "Learn While You Copy",
    description:
      "Leaders attach notes, rationale, and risk context to each trade. Use strategy tags and post-trade debriefs to sharpen your own playbook.",
    accent: "emerald",
    icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
    tint: "bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-500/10 dark:to-transparent",
  },
];

const FeaturesSection = () => (
  <Section tone="white" id="features">
    <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
      <SectionHeading
        align="left"
        eyebrow="Platform Features"
        accent="violet"
        title="Why choose"
        highlight="CapsyncPro"
        highlightClass="cs-text-sunset"
        subtitle="The most advanced copy trading platform with enterprise-grade security and lightning-fast execution."
      />
      <Link
        href="/register"
        className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400"
      >
        Explore the platform
        <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </Link>
    </div>

    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
      {features.map((f, i) => (
        <div
          key={f.title}
          className={`group relative overflow-hidden rounded-3xl border border-gray-200/80 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-28px_rgba(30,64,175,0.35)] dark:border-white/[0.07] ${f.tint} ${
            i === 0 ? "sm:col-span-2 lg:p-9" : ""
          }`}
        >
          <IconChip accent={f.accent} size={i === 0 ? "lg" : "md"}>
            {I(f.icon)}
          </IconChip>
          <h3 className={`mt-6 font-bold text-gray-900 dark:text-white ${i === 0 ? "text-xl lg:text-2xl" : "text-lg"}`}>{f.title}</h3>
          <p className={`mt-3 text-sm leading-relaxed text-gray-600 dark:text-slate-400 ${i === 0 ? "max-w-xl lg:text-[15px]" : ""}`}>
            {f.description}
          </p>
          {i === 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {["Ticker", "Strike", "Expiry", "Premium", "Size", "Timestamp"].map((t) => (
                <span key={t} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-blue-200 dark:bg-white/5 dark:text-blue-300 dark:ring-blue-400/20">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* AutoGuard spotlight */}
      <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#f59e0b_0%,#f97316_45%,#db2777_100%)] p-7 text-white shadow-[0_24px_60px_-28px_rgba(249,115,22,0.7)] sm:col-span-2 lg:col-span-3 lg:p-10">
        <div aria-hidden className="absolute inset-0 cs-dots-dark opacity-30" />
        <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-yellow-200/40 blur-3xl" />
        <div className="relative flex h-full flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30 backdrop-blur">
            {I("M5 3l7 7 7-7M5 21h14M7 21V10l5 5 5-5v11")}
          </span>
          <div className="lg:flex-1">
          <h3 className="text-lg font-bold lg:text-2xl">Unique Options Features</h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90 lg:text-[15px]">
            AutoGuard™: optional auto-TP/SL by premium, % move, or delta. Smart protections built right into every trade
            you copy.
          </p>
          </div>
          <Link
            href="/autoguard"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-orange-600 shadow-lg transition-all hover:-translate-y-0.5"
          >
            Discover AutoGuard™
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  </Section>
);

export default FeaturesSection;
