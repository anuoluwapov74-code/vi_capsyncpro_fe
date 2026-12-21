"use client";

import { useEffect, useState, useRef } from "react";

// Animated counter hook
const useCountUp = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [started, end, duration]);

  return { count, ref };
};

const STATS = [
  {
    value: 118,
    suffix: "+",
    label: "Active Traders",
    note: "Vetted strategy leaders",
    card: "bg-gradient-to-br from-blue-50 to-sky-100/70 ring-blue-200/70 dark:from-blue-500/10 dark:to-sky-500/5 dark:ring-blue-400/20",
    num: "from-blue-700 to-sky-500 dark:from-blue-300 dark:to-sky-300",
    chip: "from-blue-500 to-blue-700",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    value: 10,
    suffix: "M+",
    label: "Total Volume",
    note: "Copied across the platform",
    card: "bg-gradient-to-br from-violet-50 to-fuchsia-100/60 ring-violet-200/70 dark:from-violet-500/10 dark:to-fuchsia-500/5 dark:ring-violet-400/20",
    num: "from-violet-700 to-fuchsia-500 dark:from-violet-300 dark:to-fuchsia-300",
    chip: "from-violet-500 to-purple-700",
    icon: "M3 17l6-6 4 4 8-8M14 7h7v7",
  },
  {
    value: 1,
    suffix: "M+",
    label: "Users",
    note: "Investors worldwide",
    card: "bg-gradient-to-br from-cyan-50 to-teal-100/60 ring-cyan-200/70 dark:from-cyan-500/10 dark:to-teal-500/5 dark:ring-cyan-400/20",
    num: "from-cyan-700 to-teal-500 dark:from-cyan-300 dark:to-teal-300",
    chip: "from-cyan-400 to-teal-600",
    icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];

const StatsSection = () => {
  return (
    <section className="relative overflow-hidden bg-white py-16 dark:bg-[#070b16] lg:py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          {/* Globally Regulated */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-blue-50 px-4 py-2.5 ring-1 ring-emerald-200/70 dark:from-emerald-500/10 dark:to-blue-500/10 dark:ring-emerald-400/20">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 shadow-lg shadow-emerald-500/30">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">Globally Regulated</span>
            </div>
            <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-[2.75rem]">
              Numbers that <span className="cs-text-ocean">speak for themselves</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-gray-600 dark:text-slate-400 lg:text-base">
              A growing community of traders and investors copying with confidence, every single day.
            </p>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {STATS.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const StatCard = ({
  value,
  suffix,
  label,
  note,
  card,
  num,
  chip,
  icon,
}: (typeof STATS)[number]) => {
  const { count, ref } = useCountUp(value, 2000);
  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-3xl p-6 ring-1 ring-inset transition-transform duration-300 hover:-translate-y-1 lg:p-7 ${card}`}
    >
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${chip} shadow-lg`}>
        <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
        </svg>
      </span>
      <div className={`mt-6 bg-gradient-to-r bg-clip-text text-4xl font-bold leading-none tracking-tight text-transparent lg:text-5xl ${num}`}>
        {count}
        {suffix}
      </div>
      <div className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">{label}</div>
      <div className="mt-0.5 text-xs text-gray-500 dark:text-slate-400">{note}</div>
    </div>
  );
};

export default StatsSection;
