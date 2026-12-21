"use client";

import React, { useState } from "react";
import Link from "next/link";
import GetAppSection from "./GetAppSection";
import { BrandMark } from "./Navbar";

interface FooterLink {
  label: string;
  href: string;
}

const GROUPS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Why CapsyncPro",
    links: [
      { label: "CopyTrader™", href: "/copy-trading" },
      { label: "Smart Portfolios", href: "/smart-portfolio" },
      { label: "Pro Investor", href: "/pro-investor" },
      { label: "AutoGuard™", href: "/autoguard" },
    ],
  },
  {
    title: "Markets",
    links: [
      { label: "Stocks", href: "/markets/stocks" },
      { label: "Crypto", href: "/markets/crypto" },
      { label: "ETFs", href: "/markets/etfs" },
      { label: "Indices", href: "/markets/indices" },
      { label: "Commodities", href: "/markets/commodities" },
      { label: "Currencies", href: "/markets/currencies" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Leader", href: "/leader" },
      { label: "Affiliate", href: "/affiliate" },
      { label: "Broker", href: "/broker" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "User Guide", href: "/user-guide" },
      { label: "Leader Guide", href: "/leader-guide" },
      { label: "Affiliate Guide", href: "/affiliate-guide" },
      { label: "FAQ", href: "/faq" },
      { label: "support@capsyncpro.com", href: "mailto:support@capsyncpro.com" },
    ],
  },
  {
    title: "Legals",
    links: [
      { label: "Terms Of Service", href: "/terms-of-service" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Cookies Policy", href: "/cookies-policy" },
      { label: "Risk Disclaimer", href: "/risk-disclaimer" },
      { label: "Conflict of Interest Policy", href: "/conflict-of-interest" },
      { label: "Declaration of Consent", href: "/declaration-of-consent" },
      { label: "End-User License Agreement", href: "/end-user-license-agreement" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#04060d] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/4 h-80 w-[40rem] rounded-full bg-blue-700/20 blur-[140px]" />
        <div className="absolute -bottom-40 right-0 h-80 w-96 rounded-full bg-violet-700/15 blur-[140px]" />
      </div>
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-3">
            <Link href="/" aria-label="CapsyncPro home">
              <BrandMark dark />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Copy trade with CapsyncPro — mirror real-time stock and options trades from top-performing traders.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { t: "Stocks & ETFs", c: "text-blue-300 ring-blue-400/25 bg-blue-500/10" },
                { t: "Options", c: "text-violet-300 ring-violet-400/25 bg-violet-500/10" },
                { t: "Multi-leg", c: "text-cyan-300 ring-cyan-400/25 bg-cyan-500/10" },
              ].map((b) => (
                <span key={b.t} className={`rounded-full px-3 py-1 text-[11px] font-medium ring-1 ring-inset ${b.c}`}>
                  {b.t}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <GetAppSection />
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-5 lg:gap-6">
            {GROUPS.map((g) => (
              <FooterSection key={g.title} title={g.title} links={g.links} />
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 border-t border-white/[0.07] pt-8">
          <div className="space-y-4 text-xs leading-relaxed">
            <p className="text-slate-500">
              Disclaimer: CAPSYNCPRO ( CRD # 147179/SEC#:801-69167 ), a
              Financial Services Company authorised and regulated by the
              Securities and Exchange Commission (SEC) and registered with the
              Financial Industry Regulatory Authority (FINRA) under the above
              referenced registration numbers. CAPSYNCPRO is a duly
              incorporated limited liability company operating as a licensed
              investment and social trading platform, providing access to global
              financial markets including equities, commodities, currencies,
              indices, and digital assets. CAPSYNCPRO operates across
              multiple jurisdictions in accordance with applicable securities
              laws and financial services regulations, offering its products and
              services to eligible clients in jurisdictions where such services
              are permitted by law. The company maintains its principal place of
              business in the United States and operates internationally through
              its affiliates and correspondent entities, all of which are
              subject to the oversight and regulatory framework established by
              the relevant authorities in their respective regions.
              CAPSYNCPRO is committed to full regulatory compliance and the
              protection of its clients&apos; interests at all times. Clients who
              are tax residents of certain jurisdictions may be subject to local
              income taxes on income (profits) and assets in accordance with
              applicable tax laws in their country of residence.
            </p>
            <p className="text-slate-500">
              Past performance is not an indication of future results. You
              should seek advice from an independent and suitably licensed
              financial advisor and ensure that you have the risk appetite,
              relevant experience and knowledge before you decide to trade.
              Under no circumstances shall CAPSYNCPRO have any liability to any
              person or entity for any loss or damage in whole or part caused
              by, resulting from, or relating to any transactions related to
              Stock and options investments are risky and do not benefit from
              the protections available to clients receiving MiFID regulated
              investment services for dispute resolution. Trading with
              CAPSYNCPRO by following and/or copying or replicating the trades
              of other traders involves a high level of risks, even when
              following and/or copying or replicating the top-performing
              traders. Such risks include the risk that you may be
              following/copying the trading decisions of possibly inexperienced
              or unprofessional traders, or traders whose ultimate purpose or
              intention, or financial status may differ from yours. Past
              performance of a CAPSYNCPRO Community Member is not a reliable
              indicator of his future performance. Content on CAPSYNCPRO&apos;s
              social trading platform is generated by members of its community
              and does not contain advice or recommendations by or on behalf of
              CAPSYNCPRO - Your Social Investment Network.
            </p>
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-slate-500 sm:flex-row">
            <p>Copyright &copy; 2006-2026 CAPSYNCPRO - Your Social Investment Network, All rights reserved.</p>
            <div className="flex gap-5">
              <Link href="/terms-of-service" className="hover:text-white">Terms</Link>
              <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
              <Link href="/risk-disclaimer" className="hover:text-white">Risk</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterSection = ({ title, links }: { title: string; links: FooterLink[] }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/[0.07] lg:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-4 text-left lg:pointer-events-none lg:py-0"
        aria-expanded={isOpen}
      >
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-white">{title}</span>
        <svg
          className={`h-4 w-4 text-slate-500 transition-transform duration-300 lg:hidden ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 lg:max-h-none lg:opacity-100 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="space-y-2.5 pb-4 lg:mt-5 lg:pb-0">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`${link.href.startsWith("mailto:") ? "break-all" : ""} text-sm text-slate-400 transition-colors hover:text-blue-300`}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Footer;
