import React from "react";
import { Section, IconChip, type Accent } from "./ui";

const badges: { title: string; description: string; accent: Accent; icon: string; tint: string }[] = [
  {
    title: "Social",
    description: "More than 35 million users globally",
    accent: "blue",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
    tint: "hover:border-blue-300 dark:hover:border-blue-400/30",
  },
  {
    title: "Reliable",
    description: "A leader in the fintech space since 2007",
    accent: "emerald",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    tint: "hover:border-emerald-300 dark:hover:border-emerald-400/30",
  },
  {
    title: "Secured",
    description: "Utilising best security practices for client money and assets safety",
    accent: "amber",
    icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
    tint: "hover:border-amber-300 dark:hover:border-amber-400/30",
  },
  {
    title: "Global",
    description: "Providing services around the world",
    accent: "violet",
    icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    tint: "hover:border-violet-300 dark:hover:border-violet-400/30",
  },
];

const TrustSection = () => (
  <Section tone="slate" className="!py-14 lg:!py-20">
    <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 dark:text-slate-500">
      Trusted by investors around the world
    </p>
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
      {badges.map((b) => (
        <div
          key={b.title}
          className={`group flex flex-col items-start rounded-3xl border border-white bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_50px_-28px_rgba(15,23,42,0.35)] dark:border-white/[0.07] dark:bg-white/[0.03] dark:hover:bg-white/[0.05] lg:p-7 ${b.tint}`}
        >
          <IconChip accent={b.accent}>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d={b.icon} />
            </svg>
          </IconChip>
          <h3 className="mt-5 text-base font-bold text-gray-900 dark:text-white lg:text-lg">{b.title}</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-gray-600 dark:text-slate-400 lg:text-sm">{b.description}</p>
        </div>
      ))}
    </div>
  </Section>
);

export default TrustSection;
