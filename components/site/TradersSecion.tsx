"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Section, SectionHeading } from "./ui";

interface TraderData {
  id: number;
  name: string;
  username: string;
  badge: string;
  gain: string;
  copiers: number;
  risk: number;
}

const AVATAR = [
  "from-fuchsia-500 to-violet-600",
  "from-amber-400 to-orange-500",
  "from-emerald-400 to-teal-600",
];

const TradersSection = () => {
  const [traders, setTraders] = useState<TraderData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTraders = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_APP_BACKEND_ORIGIN}/traders/`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data)) setTraders(data.slice(0, 3));
        }
      } catch (error) {
        console.error("Error fetching traders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTraders();
  }, []);

  return (
    <Section tone="plum" decor="glow">
      <SectionHeading
        eyebrow="Top Performers"
        accent="rose"
        title="Copy from the"
        highlight="best traders"
        highlightClass="cs-text-berry"
        subtitle="Our top-performing traders have consistently delivered exceptional results. Choose from a diverse range of trading strategies."
        dark
      />

      <div className="mt-12 lg:mt-16">
        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-[300px] animate-pulse rounded-3xl border border-white/[0.07] bg-white/[0.04]" />
            ))}
          </div>
        ) : traders.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {traders.map((trader, index) => (
              <TraderCard
                key={trader.id ?? index}
                index={index}
                name={trader.name}
                role={trader.badge === "gold" ? "Expert" : trader.badge === "silver" ? "Advanced" : "Trader"}
                copiers={trader.copiers}
                profit={`${parseFloat(trader.gain).toFixed(2)}%`}
                profitPeriod="1M"
                totalCopiers={trader.copiers}
                riskLevel={trader.risk <= 3 ? "Low Risk" : trader.risk <= 6 ? "Balanced Risk" : "High Risk"}
              />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </div>

      <div className="mt-10 flex justify-center lg:mt-12">
        <Link
          href="/login"
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-8 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:border-violet-300/50 hover:bg-white/10"
        >
          View All Traders
          <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </Section>
  );
};

const EmptyState = () => (
  <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-sm sm:p-12">
    <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-fuchsia-500/25 blur-[90px]" />
    <div className="relative">
      <div className="mx-auto flex w-fit -space-x-3">
        {AVATAR.map((g, i) => (
          <span key={g} className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ring-4 ring-[#150a2b] ${g}`}>
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {i === 1 ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8M14 7h7v7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              )}
            </svg>
          </span>
        ))}
      </div>
      <h3 className="mt-6 text-xl font-bold text-white sm:text-2xl">Our leaderboard is being curated</h3>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
        Every strategy leader is vetted before going live. Create your account to browse verified traders as soon as
        they are listed — or apply to become a leader yourself.
      </p>
      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href="/register"
          className="inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5 hover:bg-blue-500 sm:w-auto"
        >
          Create free account
        </Link>
        <Link
          href="/leader"
          className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
        >
          Become a leader
        </Link>
      </div>
    </div>
  </div>
);

interface TraderCardProps {
  index: number;
  name: string;
  role: string;
  copiers: number;
  profit: string;
  profitPeriod: string;
  totalCopiers: number;
  riskLevel: string;
}

const TraderCard = ({ index, name, role, copiers, profit, profitPeriod, totalCopiers, riskLevel }: TraderCardProps) => (
  <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#22103f] transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-300/30 hover:shadow-[0_30px_70px_-30px_rgba(139,92,246,0.6)]">
    <div className={`h-20 bg-gradient-to-r opacity-80 ${AVATAR[index % AVATAR.length]}`} />
    <div className="-mt-8 px-6">
      <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-xl font-bold text-white ring-4 ring-[#22103f] ${AVATAR[index % AVATAR.length]}`}>
        {name.charAt(0).toUpperCase()}
      </div>
      <div className="mt-3 truncate text-base font-bold text-white">{name}</div>
      <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
        {role}
      </div>
    </div>

    <div className="p-6">
      <div className="grid grid-cols-3 gap-2 rounded-2xl bg-white/[0.04] p-3 text-center">
        <div>
          <div className="text-base font-bold text-white">{copiers.toLocaleString()}</div>
          <div className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-500">Copiers</div>
        </div>
        <div className="border-x border-white/[0.06]">
          <div className="text-base font-bold text-emerald-400">{profit}</div>
          <div className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-500">Profit ({profitPeriod})</div>
        </div>
        <div>
          <div className="text-base font-bold text-white">{totalCopiers.toLocaleString()}</div>
          <div className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-500">Total</div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-slate-400">Risk level</span>
        <span className="rounded-full bg-violet-400/15 px-3 py-0.5 text-xs font-semibold text-violet-200">{riskLevel}</span>
      </div>

      <Link
        href="/login"
        className="mt-5 flex w-full items-center justify-center rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/30"
      >
        Copy Trader
      </Link>
    </div>
  </div>
);

export default TradersSection;
