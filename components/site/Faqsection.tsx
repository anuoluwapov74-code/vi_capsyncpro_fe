"use client";

import React, { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    question: "Do I need trading experience?",
    answer:
      "No trading experience is required. Our platform is designed for both beginners and experienced traders. You can start copying expert traders immediately and learn as you go.",
  },
  {
    question: "Can I stop copying anytime?",
    answer:
      "Yes, you have complete control. You can start or stop copying any trader at any time with just one click. There are no lock-in periods or penalties for stopping.",
  },
  {
    question: "Is my money safe?",
    answer:
      "Your funds are held in top-tier institutions and are completely secure. We use bank-level encryption and security measures. Your money remains in your own brokerage account, and we never have direct access to your funds.",
  },
  {
    question: "What is the minimum investment?",
    answer:
      "The minimum investment depends on the Expert Trader you choose to copy and their trading requirements. While you can start with as little as $5,000, we generally recommend investing at least $25,000 or more to achieve better diversification and maximize the strategy's potential.",
  },
];

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-[#fff7ed] py-16 lg:py-24">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-orange-200/60 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-amber-200/50 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-orange-700 ring-1 ring-inset ring-orange-200 dark:bg-violet-500/10 dark:text-violet-300 dark:ring-violet-400/20">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            FAQ
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-[2.85rem]">
            Your Questions, <span className="cs-text-sunset">Answered</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-gray-600 dark:text-slate-400 lg:text-lg">
            Got questions about how copy trading works? We&apos;ve compiled answers to the most frequently asked
            questions.
          </p>

          <div className="mt-8 rounded-3xl bg-white p-6 shadow-[0_20px_50px_-25px_rgba(234,88,12,0.3)] ring-1 ring-orange-100 dark:bg-white/[0.04] dark:ring-white/10">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-white">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Still have questions?</p>
                <p className="text-xs text-gray-500 dark:text-slate-400">Browse the full FAQ or reach our team.</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/faq" className="rounded-full bg-blue-600 px-5 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
                View all FAQs
              </Link>
              <a
                href="mailto:support@capsyncpro.com"
                className="rounded-full border border-gray-200 px-5 py-2 text-xs font-semibold text-gray-700 transition hover:border-orange-400 hover:text-orange-700 dark:border-white/15 dark:text-slate-200"
              >
                support@capsyncpro.com
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-orange-200 bg-white shadow-[0_18px_40px_-22px_rgba(234,88,12,0.35)] dark:border-violet-400/25 dark:bg-white/[0.06]"
                    : "border-white/0 bg-white/70 hover:bg-white dark:bg-white/[0.03] dark:hover:bg-white/[0.05]"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-4 p-5 text-left lg:p-6"
                  aria-expanded={isOpen}
                >
                  <span className={`font-mono text-xs ${isOpen ? "text-orange-600" : "text-gray-400"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-[15px] font-semibold text-gray-900 dark:text-white lg:text-base">{faq.question}</span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen ? "rotate-45 bg-blue-600 text-white" : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>
                <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 pl-[3.25rem] text-sm leading-relaxed text-gray-600 dark:text-slate-400 lg:px-6 lg:pl-[3.6rem]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
