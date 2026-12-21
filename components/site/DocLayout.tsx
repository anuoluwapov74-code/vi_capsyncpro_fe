import React from "react";
import Link from "next/link";
import { PageHero, type Accent } from "./ui";
import DocToc from "./DocToc";

type Props = {
  eyebrow: string;
  accent?: Accent;
  title: string;
  highlight?: string;
  subtitle?: React.ReactNode;
  meta?: string;
  variant?: "aurora" | "light";
  related?: { label: string; href: string }[];
  children: React.ReactNode;
};

/** Shared shell for guide and legal pages: hero, sticky table of contents, content card. */
export default function DocLayout({ eyebrow, accent = "cyan", title, highlight, subtitle, meta, variant = "aurora", related, children }: Props) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        accent={accent}
        title={title}
        highlight={highlight}
        subtitle={subtitle}
        variant={variant}
        meta={
          meta ? (
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 ring-inset ${
                variant === "aurora"
                  ? "bg-white/5 text-slate-300 ring-white/15"
                  : "bg-white text-gray-600 ring-gray-200 dark:bg-white/5 dark:text-slate-300 dark:ring-white/15"
              }`}
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {meta}
            </span>
          ) : undefined
        }
      />

      <section className="relative bg-slate-50 py-12 dark:bg-[#0b0f1c] lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10 lg:px-8">
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-5">
              <DocToc />
              {related && related.length > 0 && (
                <div className="rounded-3xl bg-[linear-gradient(140deg,#1d4ed8_0%,#4338ca_60%,#0e7490_100%)] p-5 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Related</p>
                  <ul className="mt-3 space-y-1.5">
                    {related.map((r) => (
                      <li key={r.href}>
                        <Link href={r.href} className="text-sm font-medium text-white/90 hover:text-white">
                          {r.label} &rarr;
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>

          <article
            data-doc-article
            className="cs-legal min-w-0 rounded-[2rem] border border-gray-200/80 bg-white p-6 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.45)] dark:border-white/[0.07] dark:bg-[#0d1324] sm:p-10 lg:p-14"
          >
            {children}
          </article>
        </div>
      </section>
    </>
  );
}
