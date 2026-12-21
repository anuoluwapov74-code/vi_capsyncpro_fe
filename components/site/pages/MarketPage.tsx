import Link from "next/link";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import PagePreloader from "@/components/PagePreloader";
import { TabbedFaq } from "./Accordion";
import { Section, SectionHeading, PrimaryButton, GhostButton, IconChip, type Accent } from "@/components/site/ui";
import { Crumbs, Photo, CheckList, Ico, ICONS } from "@/components/site/blocks";
import content from "@/lib/siteContent.json";

export const MARKETS = ["stocks", "crypto", "etfs", "indices", "commodities", "currencies"] as const;
export type Market = (typeof MARKETS)[number];

type Ticker = { sym: string; name: string; price: string; change: string };
type Cfg = { hero: string; slide: string; newImg: string; icons: [string, string, string, string]; slideHrefs: [string, string, string]; tickers: Ticker[] };

const CONFIG: Record<Market, Cfg> = {
  stocks: {
    hero: "/images/site/stock-image-1.jpg", slide: "/images/site/stock-proper.jpg", newImg: "/images/site/business-2.jpg",
    icons: [ICONS.swap, ICONS.users, ICONS.coins, ICONS.chart], slideHrefs: ["/user-guide", "/copy-trading", "/smart-portfolio"],
    tickers: [
      { sym: "NVDA", name: "NVIDIA Corp.", price: "$131.24", change: "+2.81%" },
      { sym: "AAPL", name: "Apple Inc.", price: "$228.40", change: "+1.12%" },
      { sym: "MSFT", name: "Microsoft Corp.", price: "$441.06", change: "+0.64%" },
      { sym: "TSLA", name: "Tesla Inc.", price: "$248.50", change: "-1.37%" },
    ],
  },
  crypto: {
    hero: "/images/site/love-stock.jpg", slide: "/images/site/pro_woman_1.jpg", newImg: "/images/site/business-hero.jpg",
    icons: [ICONS.swap, ICONS.wallet, ICONS.layers, ICONS.users], slideHrefs: ["/user-guide", "/register", "/copy-trading"],
    tickers: [
      { sym: "BTC", name: "Bitcoin", price: "$69,259", change: "+1.84%" },
      { sym: "ETH", name: "Ethereum", price: "$3,582", change: "+2.26%" },
      { sym: "SOL", name: "Solana", price: "$172.40", change: "+4.10%" },
      { sym: "XRP", name: "XRP", price: "$0.62", change: "-0.75%" },
    ],
  },
  etfs: {
    hero: "/images/site/business-1.jpg", slide: "/images/site/happy-business.jpg", newImg: "/images/site/team_5.jpg",
    icons: [ICONS.swap, ICONS.pie, ICONS.repeat, ICONS.users], slideHrefs: ["/user-guide", "/smart-portfolio", "/copy-trading"],
    tickers: [
      { sym: "SPY", name: "S&P 500 ETF", price: "$548.12", change: "+0.71%" },
      { sym: "QQQ", name: "Nasdaq 100 ETF", price: "$472.90", change: "+1.18%" },
      { sym: "VTI", name: "Total US Market ETF", price: "$271.35", change: "+0.66%" },
      { sym: "GLD", name: "Gold ETF", price: "$214.08", change: "-0.22%" },
    ],
  },
  indices: {
    hero: "/images/site/stock-work.jpg", slide: "/images/site/business-1.jpg", newImg: "/images/site/team_4.jpg",
    icons: [ICONS.swap, ICONS.globe, ICONS.shield, ICONS.users], slideHrefs: ["/user-guide", "/copy-trading", "/register"],
    tickers: [
      { sym: "US500", name: "S&P 500", price: "5,482.6", change: "+0.74%" },
      { sym: "NSDQ100", name: "Nasdaq 100", price: "19,701", change: "+1.12%" },
      { sym: "DJ30", name: "Dow Jones 30", price: "39,118", change: "+0.41%" },
      { sym: "UK100", name: "FTSE 100", price: "8,164.1", change: "-0.18%" },
    ],
  },
  commodities: {
    hero: "/images/site/stock-proper.jpg", slide: "/images/site/love-stock.jpg", newImg: "/images/site/team_3.jpg",
    icons: [ICONS.swap, ICONS.gem, ICONS.shield, ICONS.users], slideHrefs: ["/user-guide", "/smart-portfolio", "/copy-trading"],
    tickers: [
      { sym: "GOLD", name: "Gold", price: "$2,331.40", change: "+0.62%" },
      { sym: "OIL", name: "Crude Oil WTI", price: "$81.54", change: "+1.38%" },
      { sym: "SILVER", name: "Silver", price: "$29.42", change: "+0.95%" },
      { sym: "NATGAS", name: "Natural Gas", price: "$2.60", change: "-2.14%" },
    ],
  },
  currencies: {
    hero: "/images/site/business-2.jpg", slide: "/images/site/stock-work.jpg", newImg: "/images/site/pro_woman_1.jpg",
    icons: [ICONS.swap, ICONS.clock, ICONS.shield, ICONS.users], slideHrefs: ["/user-guide", "/copy-trading", "/register"],
    tickers: [
      { sym: "EUR/USD", name: "Euro / US Dollar", price: "1.0712", change: "+0.18%" },
      { sym: "GBP/USD", name: "Pound / US Dollar", price: "1.2648", change: "+0.22%" },
      { sym: "USD/JPY", name: "US Dollar / Yen", price: "160.84", change: "-0.31%" },
      { sym: "AUD/USD", name: "Aussie / US Dollar", price: "0.6661", change: "+0.09%" },
    ],
  },
};

export const marketText = (m: Market) => (content.marketPages as unknown as Record<string, Record<string, string>>)[m];
const common = content.marketPages.common;

const WHY_STYLE: { accent: Accent; card: string }[] = [
  { accent: "blue", card: "from-blue-500/15 to-transparent" },
  { accent: "violet", card: "from-violet-500/15 to-transparent" },
  { accent: "emerald", card: "from-emerald-500/15 to-transparent" },
  { accent: "amber", card: "from-amber-500/15 to-transparent" },
];
const SLIDE_STYLE = [
  { tone: "bg-gradient-to-br from-blue-50 to-white ring-blue-100", eyebrow: "text-blue-600" },
  { tone: "bg-gradient-to-br from-violet-50 to-white ring-violet-100", eyebrow: "text-violet-600" },
  { tone: "bg-gradient-to-br from-emerald-50 to-white ring-emerald-100", eyebrow: "text-emerald-600" },
];
const TRUST = [
  { icon: ICONS.shield, title: common.trust1Title, sub: common.trust1Sub, c: "from-emerald-400 to-teal-600" },
  { icon: ICONS.users, title: common.trust2Title, sub: common.trust2Sub, c: "from-blue-500 to-blue-700" },
  { icon: ICONS.globe, title: common.trust3Title, sub: common.trust3Sub, c: "from-violet-500 to-purple-700" },
  { icon: ICONS.bank, title: common.trust4Title, sub: common.trust4Sub, c: "from-amber-400 to-orange-500" },
  { icon: ICONS.headset, title: common.trust5Title, sub: common.trust5Sub, c: "from-rose-400 to-pink-600" },
];

export default function MarketPage({ market }: { market: Market }) {
  const t = marketText(market);
  const cfg = CONFIG[market];
  const why = [1, 2, 3, 4].map((n) => ({ title: t[`why${n}Title`], points: [1, 2, 3, 4].map((p) => t[`why${n}Point${p}`]) }));
  const slides = [1, 2, 3].map((n) => ({ eyebrow: t[`slide${n}Eyebrow`], title: t[`slide${n}Title`], body: t[`slide${n}Body`], cta: t[`slide${n}Cta`], href: cfg.slideHrefs[n - 1] }));
  const faqTabs = [1, 2, 3, 4].map((n) => ({
    label: t[`faqTab${n}`],
    items: [1, 2, 3].map((q) => ({ q: t[`faq${n}Q${q}`], a: t[`faq${n}A${q}`] })),
  }));

  return (
    <PagePreloader>
      <Navbar />
      <main className="pt-16 lg:pt-20">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#050816] text-white">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="cs-drift absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-blue-600/35 blur-[140px]" />
            <div className="cs-drift-slow absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-emerald-500/20 blur-[140px]" />
            <div className="cs-grid-dark absolute inset-0" />
          </div>
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8 lg:pb-24 lg:pt-14">
            <div>
              <Crumbs items={[{ label: common.crumbHome, href: "/" }, { label: common.crumbMarkets }, { label: t.crumb }]} />
              <h1 className="cs-rise mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]">
                {t.heroTitleA}
                <br />
                <span className="cs-text-aurora">{t.heroTitleB}.</span>
              </h1>
              <p className="cs-rise mt-5 max-w-xl text-base leading-relaxed text-slate-300 lg:text-lg" style={{ animationDelay: "120ms" }}>
                {t.heroSubtitle}
              </p>
              <div className="cs-rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "200ms" }}>
                <PrimaryButton href="/register">{common.heroCta}</PrimaryButton>
                <GhostButton href="#why" dark>{common.ctaHow}</GhostButton>
              </div>
              <p className="mt-6 text-xs text-slate-500">
                {t.heroTerms} <Link href="/terms-of-service" className="underline underline-offset-2 hover:text-slate-300">{common.termsPre}</Link> {common.termsLink}
              </p>
            </div>
            <div className="relative">
              <Photo src={cfg.hero} alt={t.heroImageAlt} className="aspect-[5/4]" priority glow="from-blue-500/40 via-emerald-400/30 to-cyan-400/30" />
              <div className="relative mx-4 -mt-16 rounded-3xl border border-white/10 bg-[#0b1230]/95 p-4 shadow-2xl shadow-black/50 backdrop-blur sm:absolute sm:-bottom-8 sm:-left-8 sm:mx-0 sm:mt-0 sm:w-72">
                <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">{common.phoneTitle}</p>
                <ul className="divide-y divide-white/[0.06]">
                  {cfg.tickers.map((x) => (
                    <li key={x.sym} className="flex items-center justify-between px-1 py-2.5">
                      <div>
                        <p className="text-sm font-semibold text-white">{x.sym}</p>
                        <p className="text-[11px] text-slate-500">{x.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold tabular-nums text-white">{x.price}</p>
                        <p className={`text-[11px] font-semibold ${x.change.startsWith("-") ? "text-rose-400" : "text-emerald-400"}`}>{x.change}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 px-1 text-[10px] text-slate-600">For illustration purposes only</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-b border-gray-100 bg-white py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">{common.trustLabel}</p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
              {TRUST.map((x) => (
                <div key={x.title} className="flex items-center gap-3">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ${x.c}`}>
                    <Ico d={x.icon} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{x.title}</p>
                    <p className="text-xs text-gray-500">{x.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <Section tone="mint" decor="grid">
          <SectionHeading eyebrow="Pricing" accent="emerald" title={t.pricingTitle} />
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_2fr]">
            <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(140deg,#059669,#0d9488_55%,#0891b2)] p-8 text-white shadow-[0_30px_70px_-35px_rgba(5,150,105,0.8)]">
              <div aria-hidden className="absolute inset-0 cs-dots-dark opacity-30" />
              <p className="relative text-sm font-semibold text-emerald-50">{t.pricingHeroLabel}</p>
              <p className="relative mt-3 text-4xl font-bold tracking-tight lg:text-5xl">{t.pricingHeroValue}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="rounded-3xl bg-white p-6 shadow-[0_16px_40px_-26px_rgba(5,150,105,0.5)]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{t[`price${n}Label`]}</p>
                  <p className="mt-2 text-lg font-bold text-gray-900 lg:text-xl">{t[`price${n}Value`]}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-gray-500">{t.pricingNote}</p>
        </Section>

        {/* Why */}
        <Section tone="ink" id="why" decor="both">
          <SectionHeading eyebrow={common.whyEyebrow.replace("CapLink Markets", "CapsyncPro")} accent="cyan" title={t.whyTitle} subtitle={t.whySub} dark />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w, i) => (
              <div key={w.title} className={`rounded-3xl border border-white/[0.08] bg-gradient-to-b p-7 ${WHY_STYLE[i].card}`}>
                <IconChip accent={WHY_STYLE[i].accent}><Ico d={cfg.icons[i]} /></IconChip>
                <h3 className="mt-6 text-lg font-bold text-white">{w.title}</h3>
                <CheckList className="mt-5" dark items={w.points} />
              </div>
            ))}
          </div>
        </Section>

        {/* Put to work */}
        <Section tone="white">
          <SectionHeading eyebrow="Features" accent="violet" title={t.workTitle} subtitle={t.workSub} />
          <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
            <Photo src={cfg.slide} alt="" className="h-full min-h-[320px]" glow="from-violet-500/40 via-blue-500/30 to-cyan-400/30" />
            <div className="grid gap-4">
              {slides.map((s, i) => (
                <div key={s.title} className={`rounded-3xl p-6 ring-1 ring-inset ${SLIDE_STYLE[i].tone}`}>
                  <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${SLIDE_STYLE[i].eyebrow}`}>{s.eyebrow}</p>
                  <h3 className="mt-2 text-lg font-bold text-gray-900">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{s.body}</p>
                  <Link href={s.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-500">
                    {s.cta} <Ico d="M13 7l5 5m0 0l-5 5m5-5H6" className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* New to */}
        <Section tone="cream">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading align="left" eyebrow={t.newEyebrow} accent="amber" title={`${t.newTitle}.`} />
              <p className="mt-6 text-[15px] leading-relaxed text-gray-600">{t.newBody}</p>
              <CheckList className="mt-6" accent="amber" items={[t.newPoint1, t.newPoint2, t.newPoint3]} />
              <div className="mt-8">
                <PrimaryButton href="/user-guide">{t.newCta}</PrimaryButton>
              </div>
            </div>
            <Photo src={cfg.newImg} alt={t.newImageAlt} glow="from-amber-300/60 via-orange-300/40 to-rose-300/40" />
          </div>
        </Section>

        {/* FAQ */}
        <Section tone="lavender">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading align="left" eyebrow={common.faqEyebrow} accent="violet" title={common.faqTitle} />
            <TabbedFaq tabs={faqTabs} />
          </div>
        </Section>

        {/* Final */}
        <Section tone="sunset" decor="glow" container="max-w-5xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-6xl">
              {t.finalTitleA} <span className="cs-text-gold">{t.finalTitleB}</span>
            </h2>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/register" className="rounded-full bg-white px-9 py-3.5 text-sm font-semibold text-rose-600 shadow-lg transition-all hover:-translate-y-0.5">
                {common.ctaStart}
              </Link>
              <Link href="/copy-trading" className="rounded-full border border-white/40 px-9 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10">
                CopyTrader™
              </Link>
            </div>
          </div>
        </Section>
        <Footer />
      </main>
    </PagePreloader>
  );
}
