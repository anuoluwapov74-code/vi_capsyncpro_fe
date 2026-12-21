"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BarChart3,
  Clock3,
  Globe2,
  Repeat,
  ShieldCheck,
  ShieldHalf,
  SlidersHorizontal,
  TrendingUp,
  Users,
  UsersRound,
} from "lucide-react";

/* Hero images. Swap these two files to change the photo:
   mobile is portrait (1024x1536), desktop is landscape (1672x941). */
const HERO_IMAGE_MOBILE = "/images/site/hero-mobile.png";
const HERO_IMAGE_DESKTOP = "/images/site/hero-desktop.png";

/* Integrations badge: one platform name at a time, fade + slide. */
const INTEGRATION_PLATFORMS = ["E-Trade", "WEBULL", "Think or Swim", "Schwab", "TradeStation", "Interactive Brokers"];

function IntegrationsBadge() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % INTEGRATION_PLATFORMS.length);
        setAnimating(false);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex max-w-full items-center gap-2 overflow-hidden whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-md sm:h-[50px] sm:px-5 sm:text-[13px]">
      <TrendingUp className="h-4 w-4 shrink-0 text-cyan-300" strokeWidth={1.8} />
      <span className="whitespace-nowrap">Integrates with:</span>
      <span
        className={`inline-block font-semibold transition-all duration-300 ${
          animating ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        {INTEGRATION_PLATFORMS[activeIndex]}
      </span>
    </div>
  );
}

const FEATURES = [
  { Icon: Repeat, title: "Automatic trade copying", desc: "Same entries and exits as the trader" },
  { Icon: SlidersHorizontal, title: "Position sizing for your account", desc: "Trades scale to your account balance" },
  { Icon: ShieldCheck, title: "Less day-to-day management", desc: "Stay invested without watching every move" },
];

/* Trust strip items. Kept to product facts only (no user counts or licences). */
const MARQUEE = [
  { Icon: ShieldCheck, title: "AutoGuard™", sub: "Built-in risk protection" },
  { Icon: UsersRound, title: "Copy Top Leaders", sub: "Automatically" },
  { Icon: Clock3, title: "Real-time execution", sub: "Every entry and exit" },
  { Icon: BarChart3, title: "Stocks, ETFs & Options", sub: "Single and multi-leg" },
  { Icon: Globe2, title: "Futures & Contracts", sub: "One copy trading account" },
  { Icon: Users, title: "Verified Leaders", sub: "Public track records" },
  { Icon: ShieldHalf, title: "Stop anytime", sub: "Full control of your capital" },
];

function HeroMarquee() {
  return (
    <div
      className="relative z-10 mt-auto w-full overflow-hidden border-y border-white/20 bg-[linear-gradient(90deg,rgba(59,130,246,0.16)_0%,rgba(99,102,241,0.12)_50%,rgba(59,130,246,0.16)_100%)] backdrop-blur-md"
      aria-label="Why investors choose CapsyncPro"
    >
      <div className="cs-marquee flex w-max py-3 sm:py-3.5">
        {[...MARQUEE, ...MARQUEE].map(({ Icon, title, sub }, k) => (
          <div
            key={k}
            aria-hidden={k >= MARQUEE.length}
            className="flex items-center gap-2 whitespace-nowrap border-r border-white/20 px-6 sm:gap-2.5 sm:px-8"
          >
            <Icon className="h-4 w-4 shrink-0 text-cyan-300 sm:h-[18px] sm:w-[18px]" strokeWidth={1.5} />
            <span className="text-[12px] font-semibold text-white sm:text-[13.5px]">{title}</span>
            <span className="text-[12px] text-slate-300/70 sm:text-[13.5px]">{sub}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const ticks = [
  { sym: "AAPL",  val: "$214.38", change: "2.74%", up: true  },
  { sym: "NVDA",  val: "$138.85", change: "3.18%", up: true  },
  { sym: "MSFT",  val: "$421.10", change: "1.42%", up: true  },
  { sym: "TSLA",  val: "$175.22", change: "0.87%", up: false },
  { sym: "AMZN",  val: "$192.45", change: "0.74%", up: true  },
  { sym: "GOOGL", val: "$175.80", change: "0.52%", up: true  },
  { sym: "META",  val: "$512.30", change: "1.10%", up: true  },
  { sym: "NFLX",  val: "$638.94", change: "0.43%", up: false },
  { sym: "AMD",   val: "$162.75", change: "2.05%", up: true  },
  { sym: "JPM",   val: "$224.60", change: "0.31%", up: false },
];

/* Stock ticker tape directly under the navbar. */
const TickerTape = () => (
  <div className="ticker-tape relative z-10 py-2.5">
    <div className="ticker-inner">
      {[...ticks, ...ticks].map((tick, i) => (
        <React.Fragment key={i}>
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.72rem]">
            <span className="font-semibold text-[#bfdbfe]">{tick.sym}</span>
            <span className="text-white/70">{tick.val}</span>
            <span className={tick.up ? "text-[#34d399]" : "text-[#fb7185]"}>
              {tick.up ? "\u25B2" : "\u25BC"}
              {tick.change}
            </span>
          </span>
          <span className="text-[rgba(96,165,250,0.3)]">|</span>
        </React.Fragment>
      ))}
    </div>
  </div>
);

const HeroSection = () => (
  <>
  <TickerTape />
  <section className="relative flex min-h-[640px] w-full flex-col overflow-hidden bg-[#050816] text-white sm:min-h-[740px] lg:min-h-[710px]">
    {/* Full-bleed photo backdrop, one image per breakpoint */}
    <div className="absolute inset-0">
      <div className="absolute inset-0 lg:hidden">
        <Image
          src={HERO_IMAGE_MOBILE}
          alt="Trader reviewing live charts"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "68% 38%" }}
        />
      </div>
      <div className="absolute inset-0 hidden lg:block">
        <Image
          src={HERO_IMAGE_DESKTOP}
          alt="Trader reviewing live charts"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "62% 50%" }}
        />
      </div>
      {/* Scrim: keeps every line legible over the photo */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,22,0.82) 0%, rgba(5,8,22,0.40) 28%, rgba(5,8,22,0.55) 62%, rgba(5,8,22,0.94) 100%)",
        }}
      />
      {/* Left wash so the copy column stays readable on wide screens */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[55%] bg-gradient-to-r from-[#050816]/70 to-transparent lg:block" />
      {/* Bottom fade into the trust strip */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[30%] bg-gradient-to-t from-[#050816] from-10% to-transparent" />
    </div>

    {/* Content */}
    <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 pt-8 sm:px-8 sm:pb-12 sm:pt-12 lg:px-8 lg:pb-8 lg:pt-14">
      <div className="flex flex-col items-start text-left lg:max-w-[580px]">
        <div className="cs-rise mb-3 flex w-full justify-start sm:mb-6">
          <IntegrationsBadge />
        </div>

        <h1
          className="cs-rise w-full min-w-0 text-[36px] font-bold leading-[1.06] tracking-tight drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)] sm:text-[48px] lg:text-[56px] xl:text-[64px]"
          style={{ animationDelay: "60ms" }}
        >
          <span className="block bg-gradient-to-b from-white to-blue-100 bg-clip-text text-transparent">Copy Futures,</span>
          <span className="block bg-gradient-to-b from-white to-blue-100 bg-clip-text text-transparent">Options &amp;</span>
          <span className="block bg-gradient-to-b from-blue-300 to-blue-500 bg-clip-text text-transparent">Contracts with</span>
          <span className="block bg-gradient-to-b from-sky-300 to-blue-500 bg-clip-text text-transparent">Precision.</span>
        </h1>

        <p
          className="cs-rise mt-2 w-full max-w-[480px] break-words text-[13px] leading-[1.65] text-slate-200 [text-shadow:0_1px_12px_rgba(0,0,0,0.55)] sm:mt-5 sm:text-[15px] lg:mt-6 lg:text-[17px]"
          style={{ animationDelay: "120ms" }}
        >
          Copy real-time stock and options trades from top-performing traders and keep your capital working toward
          your long-term financial goals.
        </p>

        <div
          className="cs-rise mt-4 flex w-full max-w-[340px] flex-col items-stretch gap-2.5 sm:mt-8 sm:max-w-[560px] sm:flex-row sm:items-center sm:gap-4 lg:mt-10 lg:max-w-none"
          style={{ animationDelay: "180ms" }}
        >
          <Link
            href="#how-it-works"
            className="group relative inline-flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-blue-600 px-8 text-[14px] font-bold text-white shadow-[0_10px_40px_-8px_rgba(37,99,235,0.8)] transition-all hover:-translate-y-0.5 hover:bg-blue-500 sm:h-[52px] sm:w-auto sm:text-[15px]"
          >
            <span aria-hidden className="cs-shine absolute inset-0" />
            <span className="relative">Explore strategies</span>
            <span aria-hidden className="relative transition-transform group-hover:translate-x-0.5">&rarr;</span>
          </Link>
          <Link
            href="/register"
            className="inline-flex h-11 w-full items-center justify-center rounded-full border border-white/25 bg-white/10 px-8 text-[14px] font-medium text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white/15 sm:h-[52px] sm:w-auto sm:text-[15px]"
          >
            Register
          </Link>
        </div>
      </div>

      {/* Feature row */}
      <div className="cs-rise mt-7 w-full sm:mt-12 lg:mt-10" style={{ animationDelay: "260ms" }}>
        <div className="mx-auto grid max-w-[340px] grid-cols-3 gap-3 sm:max-w-[680px] sm:gap-8 lg:max-w-[980px] lg:gap-16">
          {FEATURES.map(({ Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-2 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-sm sm:h-12 sm:w-12">
                <Icon className="h-4 w-4 text-cyan-300 sm:h-5 sm:w-5" strokeWidth={1.6} />
              </div>
              <span className="text-center text-[9.5px] font-semibold leading-tight text-slate-100 [text-shadow:0_1px_10px_rgba(0,0,0,0.6)] sm:text-[12.5px] lg:text-[13.5px]">
                {title}
              </span>
              <span className="text-center text-[8.5px] leading-snug text-slate-400 sm:text-[11px] lg:text-[12px]">{desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Moving trust strip along the bottom edge */}
    <HeroMarquee />
  </section>
  </>
);

export default HeroSection;
