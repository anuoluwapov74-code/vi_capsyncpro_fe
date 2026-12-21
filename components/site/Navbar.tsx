"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string; icon: string; desc: string; tone: string };

const P = {
  users: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  pie: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z",
  award: "M12 15a7 7 0 100-14 7 7 0 000 14zm0 0l-4 6 1-5m3-1l4 6-1-5",
  bars: "M4 20h16M7 16V9m5 7V5m5 11v-4",
  coin: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  layers: "M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5M3 16l9 5 9-5",
  line: "M3 17l6-6 4 4 8-8M14 7h7v7",
  flame: "M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z",
  swap: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4",
};

export const WHY_LINKS: Item[] = [
  { href: "/copy-trading", label: "CopyTrader™", icon: P.users, desc: "Copy top Leaders automatically", tone: "from-blue-500 to-indigo-600" },
  { href: "/smart-portfolio", label: "Smart Portfolios", icon: P.pie, desc: "Ready-made, diversified themes", tone: "from-violet-500 to-fuchsia-600" },
  { href: "/pro-investor", label: "Pro Investor", icon: P.award, desc: "Get paid to lead", tone: "from-amber-400 to-orange-500" },
];

export const MARKET_LINKS: Item[] = [
  { href: "/markets/stocks", label: "Stocks", icon: P.bars, desc: "3,000+ global stocks", tone: "from-blue-500 to-blue-700" },
  { href: "/markets/crypto", label: "Crypto", icon: P.coin, desc: "Bitcoin, Ethereum & more", tone: "from-amber-400 to-orange-500" },
  { href: "/markets/etfs", label: "ETFs", icon: P.layers, desc: "Index, sector & bond funds", tone: "from-violet-500 to-purple-700" },
  { href: "/markets/indices", label: "Indices", icon: P.line, desc: "S&P 500, Nasdaq, FTSE…", tone: "from-cyan-400 to-sky-600" },
  { href: "/markets/commodities", label: "Commodities", icon: P.flame, desc: "Gold, oil, silver & more", tone: "from-rose-400 to-pink-600" },
  { href: "/markets/currencies", label: "Currencies", icon: P.swap, desc: "50+ forex pairs", tone: "from-emerald-400 to-teal-600" },
];

const LINKS = [
  { href: "/about", label: "About us" },
  { href: "/leader", label: "Leader" },
  { href: "/user-guide", label: "User Guide" },
  { href: "/contact-us", label: "Contact us" },
];

const Chevron = ({ open }: { open: boolean }) => (
  <svg className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const ItemIcon = ({ item, size = "h-10 w-10" }: { item: Item; size?: string }) => (
  <span className={`flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md ${size} ${item.tone}`}>
    <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
    </svg>
  </span>
);

function Dropdown({ label, items, cols = 1, pathname }: { label: string; items: Item[]; cols?: 1 | 2; pathname: string }) {
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const ref = React.useRef<HTMLDivElement>(null);
  const hovered = React.useRef(false);
  const active = items.some((i) => pathname === i.href);

  React.useEffect(() => setOpen(false), [pathname]);
  React.useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open]);

  const enter = () => { if (timer.current) clearTimeout(timer.current); hovered.current = true; setOpen(true); };
  const leave = () => { hovered.current = false; timer.current = setTimeout(() => setOpen(false), 140); };
  // A mouse click right after hover-open must not close the menu again.
  const click = () => {
    if (hovered.current) { hovered.current = false; setOpen(true); return; }
    setOpen((o) => !o);
  };

  return (
    <div ref={ref} className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        type="button"
        onClick={click}
        aria-expanded={open}
        aria-haspopup="true"
        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all xl:px-4 ${
          active || open ? "bg-white text-blue-700 shadow-sm" : "text-gray-600 hover:bg-white hover:text-blue-700"
        }`}
      >
        {label}
        <Chevron open={open} />
      </button>
      <div
        className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 transition-all duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"
        }`}
      >
        <div className={`rounded-3xl border border-gray-200/80 bg-white p-3 shadow-[0_30px_70px_-25px_rgba(15,23,42,0.35)] ${cols === 2 ? "w-[34rem]" : "w-[20rem]"}`}>
          <p className="px-3 pb-2 pt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">{label}</p>
          <div className={`grid gap-1 ${cols === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
            {items.map((it) => (
              <Link
                key={it.href}
                href={it.href}
                className={`flex items-center gap-3 rounded-2xl p-2.5 transition-colors ${pathname === it.href ? "bg-blue-50" : "hover:bg-slate-50"}`}
              >
                <ItemIcon item={it} />
                <span>
                  <span className="block text-sm font-semibold text-gray-900">{it.label}</span>
                  <span className="block text-xs text-gray-500">{it.desc}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileGroup({ label, items, onNavigate }: { label: string; items: Item[]; onNavigate: () => void }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="rounded-2xl bg-slate-50">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-gray-800">
        {label}
        <Chevron open={open} />
      </button>
      <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="grid grid-cols-1 gap-1 px-2 pb-2 sm:grid-cols-2">
            {items.map((it) => (
              <Link key={it.href} href={it.href} onClick={onNavigate} className="flex items-center gap-3 rounded-xl bg-white p-2.5">
                <ItemIcon item={it} size="h-8 w-8" />
                <span className="text-sm font-medium text-gray-800">{it.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export const BrandMark = ({ dark = false, className = "" }: { dark?: boolean; className?: string }) => (
  <span className={`flex items-center ${className}`}>
    <span className={`text-xl font-extrabold tracking-tight lg:text-[1.4rem] ${dark ? "text-white" : "text-gray-900 dark:text-white"}`}>
      <span className={dark ? "text-blue-400" : "text-blue-600 dark:text-blue-400"}>Capsync</span>Pro
    </span>
  </span>
);

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname() || "/";

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  React.useEffect(() => setMobileMenuOpen(false), [pathname]);

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 w-full border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled ? "border-gray-200/70 bg-white/90 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.18)]" : "border-gray-200/40 bg-white/95"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link href="/" aria-label="CapsyncPro home" className="shrink-0">
            <BrandMark />
          </Link>

          <div className="hidden items-center gap-0.5 rounded-full border border-gray-200/80 bg-gray-50/80 p-1 xl:flex">
            <Dropdown label="Why CapsyncPro" items={WHY_LINKS} pathname={pathname} />
            <Dropdown label="Markets" items={MARKET_LINKS} cols={2} pathname={pathname} />
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all xl:px-4 ${
                  pathname === l.href ? "bg-white text-blue-700 shadow-sm" : "text-gray-600 hover:bg-white hover:text-blue-700"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden shrink-0 items-center gap-2.5 xl:flex">
            <Link href="/login" className="rounded-full border border-blue-200 px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:border-blue-400 hover:bg-blue-50">
              Sign In
            </Link>
            <Link href="/register" className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:bg-blue-500">
              Get Started
            </Link>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <Link href="/login" className="hidden rounded-full border border-blue-200 px-4 py-2 text-xs font-semibold text-blue-700 sm:inline-flex">
              Sign In
            </Link>
            <Link href="/register" className="whitespace-nowrap rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-blue-500">
              Get Started
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-gray-200"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className={`h-0.5 w-4 bg-gray-700 transition-all duration-300 ${mobileMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`h-0.5 w-4 bg-gray-700 transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-4 bg-gray-700 transition-all duration-300 ${mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      <div className={`absolute left-0 right-0 top-full overflow-y-auto transition-all duration-300 xl:hidden ${mobileMenuOpen ? "max-h-[calc(100vh-4rem)] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="space-y-2 border-b border-gray-200/60 bg-white px-4 py-4 shadow-xl">
          <MobileGroup label="Why CapsyncPro" items={WHY_LINKS} onNavigate={() => setMobileMenuOpen(false)} />
          <MobileGroup label="Markets" items={MARKET_LINKS} onNavigate={() => setMobileMenuOpen(false)} />
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-medium ${pathname === l.href ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-blue-50"}`}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-3 py-3 text-center text-sm font-semibold text-blue-700 ring-1 ring-blue-200">
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
