import React from "react";
import Link from "next/link";
import { Section, SectionHeading } from "./ui";

const WhyChooseUs = () => (
  <Section tone="ink" decor="both">
    <SectionHeading eyebrow="The Problem & Solution" accent="amber" title="You should" highlight="know..." highlightClass="cs-text-sunset" dark />

    <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-2 lg:gap-6">
      {/* The Challenge */}
      <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#0b0f1d] p-8 lg:p-11">
        <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-rose-500/20 blur-[90px]" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-400/10 px-3 py-1 text-xs font-semibold text-rose-300 ring-1 ring-inset ring-rose-300/20">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            The Challenge
          </span>
          <h3 className="mt-5 text-2xl font-bold text-white lg:text-[1.75rem]">Studying the market takes time</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
            Building and maintaining a trading strategy is hard. Options require timing, strategy, and discipline.
            Only 11-26% of manual investors succeed on their own. With CapsyncPro, you can replicate successful trades
            from seasoned options traders to tilt the odds in your favor.
          </p>
          <div className="mt-8 flex items-end gap-4 border-t border-white/[0.06] pt-6">
            <span className="text-5xl font-bold tracking-tight text-rose-300 lg:text-6xl">11–26%</span>
            <span className="pb-2 text-xs uppercase tracking-wider text-slate-500">of manual investors
              <br />
              succeed alone
            </span>
          </div>
        </div>
      </div>

      {/* The Solution */}
      <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(140deg,#1d4ed8_0%,#4338ca_55%,#0e7490_100%)] p-8 shadow-[0_30px_80px_-30px_rgba(37,99,235,0.7)] lg:p-11">
        <div aria-hidden className="absolute inset-0 cs-dots-dark opacity-40" />
        <div aria-hidden className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-cyan-300/30 blur-[90px]" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-inset ring-white/25">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            The Solution
          </span>
          <h3 className="mt-5 text-2xl font-bold text-white lg:text-[1.75rem]">Beat the odds with Copy Trading</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-blue-100">
            Proven Success Rate. Over 73% of investors generate profits by copying top leaders—especially in dynamic
            options markets.
          </p>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-white/15 pt-6">
            <div className="flex items-end gap-4">
              <span className="text-5xl font-bold tracking-tight text-white lg:text-6xl">73%</span>
              <span className="pb-2 text-xs uppercase tracking-wider text-blue-100/80">of copiers
                <br />
                generate profits
              </span>
            </div>
            <Link
              href="/register"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Start copy trading
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  </Section>
);

export default WhyChooseUs;
