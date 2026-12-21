"use client";

import { useId, useState } from "react";

type Tier = { name: string; min: number; rate: number };
const STEPS = [5_000, 10_000, 25_000, 50_000, 100_000, 250_000, 500_000, 1_000_000, 2_500_000, 5_000_000];
const usd = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

/** Slider over copied-asset levels -> tier and estimated payout (annual rate, paid monthly). */
export default function PayoutEstimator({
  tiers,
  labels,
}: {
  tiers: Tier[];
  labels: { assets: string; tier: string; monthly: string; yearly: string; below: string; note: string };
}) {
  const id = useId();
  const [idx, setIdx] = useState(4);
  const assets = STEPS[idx];
  const tier = [...tiers].reverse().find((t) => assets >= t.min);
  const yearly = tier ? (assets * tier.rate) / 100 : 0;
  const fill = (idx / (STEPS.length - 1)) * 100;

  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-[0_30px_70px_-40px_rgba(37,99,235,0.55)] ring-1 ring-blue-100 sm:p-8">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">
        {labels.assets}
      </label>
      <p className="mt-2 text-4xl font-bold tabular-nums text-gray-900">{usd(assets)}</p>
      <input
        id={id}
        type="range"
        min={0}
        max={STEPS.length - 1}
        step={1}
        value={idx}
        onChange={(e) => setIdx(Number(e.target.value))}
        className="mt-6 h-2 w-full cursor-pointer appearance-none rounded-full accent-blue-600"
        style={{ background: `linear-gradient(90deg,#2563eb 0%,#7c3aed ${fill}%,#e5e7eb ${fill}%,#e5e7eb 100%)` }}
      />
      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-violet-50 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-600">{labels.tier}</p>
          <p className="mt-1 text-lg font-bold text-gray-900">{tier ? tier.name : "—"}</p>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600">{labels.monthly}</p>
          <p className="mt-1 text-lg font-bold tabular-nums text-gray-900">{usd(yearly / 12)}</p>
        </div>
        <div className="rounded-2xl bg-amber-50 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-600">{labels.yearly}</p>
          <p className="mt-1 text-lg font-bold tabular-nums text-gray-900">{usd(yearly)}</p>
        </div>
      </div>
      {!tier && <p className="mt-4 text-sm font-medium text-blue-700">{labels.below}</p>}
      <p className="mt-5 text-xs leading-relaxed text-gray-500">{labels.note}</p>
    </div>
  );
}
