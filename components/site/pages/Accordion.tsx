"use client";

import { useState } from "react";

export type QA = { q: string; a: string };

const TONES = {
  violet: { open: "border-violet-200 shadow-[0_18px_40px_-22px_rgba(109,40,217,0.4)]", num: "text-violet-600", btn: "bg-violet-100 text-violet-600" },
  orange: { open: "border-orange-200 shadow-[0_18px_40px_-22px_rgba(234,88,12,0.35)]", num: "text-orange-600", btn: "bg-orange-100 text-orange-600" },
  emerald: { open: "border-emerald-200 shadow-[0_18px_40px_-22px_rgba(5,150,105,0.35)]", num: "text-emerald-600", btn: "bg-emerald-100 text-emerald-600" },
};

/** Numbered FAQ accordion used on the marketing pages. */
export default function Accordion({ items, tone = "violet" }: { items: QA[]; tone?: keyof typeof TONES }) {
  const [open, setOpen] = useState<number | null>(0);
  const t = TONES[tone];
  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={`rounded-2xl border bg-white transition-all duration-300 ${isOpen ? t.open : "border-white/0 bg-white/80 hover:bg-white"}`}>
            <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center gap-4 p-5 text-left lg:p-6">
              <span className={`font-mono text-xs ${isOpen ? t.num : "text-gray-400"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 text-[15px] font-semibold text-gray-900 lg:text-base">{it.q}</span>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-blue-600 text-white" : t.btn}`}>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </span>
            </button>
            <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="px-5 pb-6 pl-[3.25rem] text-sm leading-relaxed text-gray-600 lg:px-6 lg:pl-[3.6rem]">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Tabbed FAQ (category tabs + accordion). */
export function TabbedFaq({ tabs }: { tabs: { label: string; items: QA[] }[] }) {
  const [tab, setTab] = useState(0);
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            onClick={() => setTab(i)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
              tab === i ? "bg-[linear-gradient(120deg,#2563eb,#7c3aed)] text-white shadow-lg shadow-violet-600/25" : "bg-white text-gray-600 ring-1 ring-gray-200 hover:ring-violet-300"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <Accordion key={tab} items={tabs[tab].items} />
    </div>
  );
}
