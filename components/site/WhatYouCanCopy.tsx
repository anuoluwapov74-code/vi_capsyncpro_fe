import React from "react";
import { Section, SectionHeading } from "./ui";

const items = [
  {
    no: "01",
    title: "Stocks & ETFs",
    description:
      "Full-share orders or fractional allocations, instantaneous entry/exit mirroring, price-based T/P and S/L.",
    icon: "M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z",
    tags: ["Fractional", "Full-share", "T/P & S/L"],
  },
  {
    no: "02",
    title: "Single-Leg Options (Calls & Puts)",
    description: "Replicate trade by trade: ticker, strike, expiry, premium, quantity, and timestamp.",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
    tags: ["Calls", "Puts", "Trade-by-trade"],
  },
  {
    no: "03",
    title: "Multi-Leg Options Strategies",
    description:
      "Copy complex structures as a single unit: verticals, iron condors, butterflies, calendars, ratio spreads. We preserve leg ratios and timing.",
    icon: "M4 6h16M4 12h16M4 18h7",
    tags: ["Iron condors", "Butterflies", "Calendars"],
  },
];

const WhatYouCanCopy = () => (
  <Section tone="sunset" decor="glow">
    <SectionHeading
      eyebrow="Instruments"
      accent="amber"
      title="What you"
      highlight="can copy"
      highlightClass="cs-text-gold"
      subtitle="From simple equity positions to complex multi-leg options structures — mirrored with precision."
      dark
    />

    <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-16">
      {items.map((it) => (
        <div
          key={it.no}
          className="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.15] lg:p-8"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-rose-600 shadow-lg">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d={it.icon} />
              </svg>
            </span>
            <span className="font-mono text-sm text-white/50">{it.no}</span>
          </div>
          <h3 className="mt-6 text-lg font-bold text-white lg:text-xl">{it.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/90">{it.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {it.tags.map((t) => (
              <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white ring-1 ring-inset ring-white/20">
                {t}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default WhatYouCanCopy;
