import React from "react";
import Link from "next/link";

const steps = [
  {
    title: "Create Your Account",
    description: "Join now to unlock options-focused copy trading.",
    icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    chip: "from-blue-500 to-blue-700",
  },
  {
    title: "Find Your Match",
    description: "Explore leaders known for success in options—contracts, spreads, tickers—you name it.",
    icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
    chip: "from-violet-500 to-purple-700",
  },
  {
    title: "Copy and Grow",
    description: "Replicate trades, refine strategies, and learn—all while staying in control.",
    icon: "M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z",
    chip: "from-cyan-400 to-teal-600",
  },
];

const CTASection = () => (
  <section className="relative overflow-hidden bg-white py-16 lg:py-24">
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.25rem] bg-[#05070f] px-6 py-12 text-white shadow-[0_40px_100px_-40px_rgba(29,78,216,0.65)] sm:px-10 lg:px-16 lg:py-16">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="cs-drift absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue-600/40 blur-[120px]" />
          <div className="cs-drift-slow absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-violet-600/35 blur-[120px]" />
          <div className="absolute right-1/3 top-0 h-56 w-56 rounded-full bg-cyan-500/20 blur-[100px]" />
          <div className="cs-grid-dark absolute inset-0" />
        </div>

        <div className="relative grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-14">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-cyan-400/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-200 ring-1 ring-inset ring-cyan-300/25">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Get Started
            </span>
            <h2 className="mt-5 text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              Ready to <span className="cs-text-aurora">Invest Smarter?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-slate-300 lg:mx-0">
              Three simple steps stand between you and copying proven options strategies.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/register"
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-blue-600 px-9 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-8px_rgba(37,99,235,0.8)] transition-all hover:-translate-y-0.5 hover:bg-blue-500 sm:w-auto"
              >
                <span aria-hidden className="cs-shine absolute inset-0" />
                <span className="relative">Get started now</span>
                <svg className="relative h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/login"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
              >
                Log in
              </Link>
            </div>
          </div>

          <ol className="relative space-y-3">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-sm transition-colors hover:bg-white/[0.07]"
              >
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg ${s.chip}`}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                  </svg>
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">Step {i + 1}</p>
                  <h3 className="mt-0.5 text-base font-bold text-white">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  </section>
);

export default CTASection;
