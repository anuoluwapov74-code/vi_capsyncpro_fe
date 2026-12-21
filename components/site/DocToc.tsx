"use client";

import { useEffect, useState } from "react";

type Item = { id: string; text: string };

const slug = (t: string) =>
  t.toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

export default function DocToc() {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const article = document.querySelector("[data-doc-article]");
    if (!article) return;
    const heads = Array.from(article.querySelectorAll("h2")) as HTMLElement[];
    const used = new Set<string>();
    const list = heads.map((h, i) => {
      let id = h.id || slug(h.textContent || `section-${i}`) || `section-${i}`;
      while (used.has(id)) id = `${id}-${i}`;
      used.add(id);
      h.id = id;
      return { id, text: (h.textContent || "").trim() };
    });
    setItems(list);

    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-100px 0px -65% 0px" },
    );
    heads.forEach((h) => obs.observe(h));
    return () => obs.disconnect();
  }, []);

  if (items.length < 2) return null;

  return (
    <nav aria-label="On this page" className="rounded-3xl border border-gray-200/80 bg-white p-5 shadow-[0_16px_40px_-28px_rgba(37,99,235,0.45)] dark:border-white/[0.07] dark:bg-white/[0.03]">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-400 dark:text-slate-500">On this page</p>
      <ol className="max-h-[calc(100vh-14rem)] space-y-0.5 overflow-y-auto pr-1">
        {items.map((it, i) => {
          const on = active === it.id;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                className={`flex gap-2.5 rounded-xl px-3 py-2 text-[13px] leading-snug transition-colors ${
                  on
                    ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-white"
                }`}
              >
                <span className={`font-mono text-[11px] ${on ? "text-blue-500" : "text-gray-300 dark:text-slate-600"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{it.text}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
