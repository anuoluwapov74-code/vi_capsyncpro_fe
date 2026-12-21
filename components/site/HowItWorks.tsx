import React from "react";
import { Section, SectionHeading, type Accent } from "./ui";

const steps: { number: string; title: string; description: string; accent: Accent; icon: string }[] = [
  {
    number: "01",
    title: "Create Your Account",
    description: "Sign up in minutes and verify your identity to get started with our secure platform.",
    accent: "blue",
    icon: "M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z",
  },
  {
    number: "02",
    title: "Set Your Investment Amount",
    description: "Choose how much you want to invest and set your risk management preferences.",
    accent: "violet",
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    number: "03",
    title: "Choose Strategy",
    description: "Browse through successful traders and select strategies that match your goals.",
    accent: "cyan",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  },
  {
    number: "04",
    title: "Track & Grow Your Profits",
    description: "Monitor your investments in real-time and watch your portfolio grow automatically.",
    accent: "emerald",
    icon: "M3 17l6-6 4 4 8-8M14 7h7v7",
  },
];

const NUM: Record<string, string> = {
  blue: "from-blue-500 to-blue-700 shadow-blue-600/30",
  violet: "from-violet-500 to-purple-700 shadow-violet-600/30",
  cyan: "from-cyan-400 to-sky-600 shadow-cyan-500/30",
  emerald: "from-emerald-400 to-teal-600 shadow-emerald-500/30",
};
const BAR: Record<string, string> = {
  blue: "from-blue-500 to-sky-400",
  violet: "from-violet-500 to-fuchsia-400",
  cyan: "from-cyan-400 to-teal-300",
  emerald: "from-emerald-400 to-lime-300",
};

const HowItWorks = () => (
  <Section tone="mint" id="how-it-works" decor="grid">
    <SectionHeading
      eyebrow="Simple Process"
      accent="emerald"
      highlightClass="cs-text-emerald"
      title="How it"
      highlight="works"
      subtitle="Getting started with copy trading is simple. Follow these four easy steps to begin your investment journey today."
    />

    <div className="relative mt-12 lg:mt-16">
      <div aria-hidden className="absolute left-[12%] right-[12%] top-[2.1rem] hidden h-px bg-gradient-to-r from-emerald-400/0 via-emerald-400/70 to-emerald-400/0 lg:block" />
      <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <li
            key={s.number}
            className="group relative overflow-hidden rounded-3xl border border-white bg-white p-6 shadow-[0_12px_40px_-18px_rgba(5,150,105,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-20px_rgba(5,150,105,0.45)] dark:border-white/[0.07] dark:bg-[#0e1833] lg:p-7"
          >
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${BAR[s.accent]}`} />
            <div className="flex items-center justify-between">
              <span className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:scale-110 ${NUM[s.accent]}`}>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                </svg>
              </span>
              <span className="text-4xl font-bold tracking-tight text-emerald-100">{s.number}</span>
            </div>
            <h3 className="mt-6 text-lg font-bold text-gray-900 dark:text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-400">{s.description}</p>
          </li>
        ))}
      </ol>
    </div>
  </Section>
);

export default HowItWorks;
