import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import PagePreloader from "@/components/PagePreloader";
import { Section, SectionHeading, PrimaryButton, GhostButton, IconChip, type Accent } from "@/components/site/ui";
import { SplitHero, Photo, FloatChip, StartCard, Ico, ICONS } from "@/components/site/blocks";
import content from "@/lib/siteContent.json";

const t = content.smartPortfolioPage;

export const metadata: Metadata = {
  title: "Smart Portfolios — Ready-Made Diversified Investing",
  description: t.heroSubtitle,
  alternates: { canonical: "https://capsyncpro.com/smart-portfolio" },
  openGraph: { title: "Smart Portfolios by CapsyncPro", description: t.heroSubtitle, url: "https://capsyncpro.com/smart-portfolio" },
};

const YEARS = ["2030", "2035", "2040", "2045", "2050"];
const ALLOC_LABELS = [t.allocEquities, t.allocBonds, t.allocCommodities, t.allocCash];
const ALLOC_COLORS = ["bg-blue-500", "bg-violet-500", "bg-amber-400", "bg-emerald-400"];
const CORES = [
  { name: t.core1Name, tag: t.core1Tag, alloc: [90, 5, 5, 0] },
  { name: t.core2Name, tag: t.core2Tag, alloc: [75, 15, 7, 3] },
  { name: t.core3Name, tag: t.core3Tag, alloc: [55, 35, 7, 3] },
  { name: t.core4Name, tag: t.core4Tag, alloc: [35, 55, 5, 5] },
  { name: t.core5Name, tag: t.core5Tag, alloc: [20, 65, 5, 10] },
];
const CARDS: { title: string; body: string; links: string[]; accent: Accent; icon: string }[] = [
  { title: t.card1Title, body: t.card1Body, links: [t.card1Link1, t.card1Link2, t.card1Link3], accent: "violet", icon: ICONS.sparkles },
  { title: t.card2Title, body: t.card2Body, links: [t.card2Link1, t.card2Link2, t.card2Link3], accent: "amber", icon: ICONS.star },
  { title: t.card3Title, body: t.card3Body, links: [t.card3Link1, t.card3Link2, t.card3Link3], accent: "emerald", icon: ICONS.award },
];
const FEATS: { title: string; body: string; accent: Accent; icon: string }[] = [
  { title: t.feat1Title, body: t.feat1Body, accent: "blue", icon: ICONS.pie },
  { title: t.feat2Title, body: t.feat2Body, accent: "emerald", icon: ICONS.clock },
  { title: t.feat3Title, body: t.feat3Body, accent: "violet", icon: ICONS.sparkles },
  { title: t.feat4Title, body: t.feat4Body, accent: "rose", icon: ICONS.coins },
];
const PICKS = [
  { name: t.pick1Name, theme: t.pick1Theme, body: t.pick1Body, risk: t.riskHigh, grad: "from-violet-600 to-fuchsia-500", riskTone: "bg-rose-100 text-rose-700" },
  { name: t.pick2Name, theme: t.pick2Theme, body: t.pick2Body, risk: t.riskHigh, grad: "from-blue-600 to-cyan-500", riskTone: "bg-rose-100 text-rose-700" },
  { name: t.pick3Name, theme: t.pick3Theme, body: t.pick3Body, risk: t.riskMedium, grad: "from-emerald-500 to-teal-500", riskTone: "bg-amber-100 text-amber-700" },
  { name: t.pick4Name, theme: t.pick4Theme, body: t.pick4Body, risk: t.riskLow, grad: "from-amber-400 to-orange-500", riskTone: "bg-emerald-100 text-emerald-700" },
];

export default function SmartPortfolioPage() {
  return (
    <PagePreloader>
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <SplitHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Why CapsyncPro" }, { label: t.crumbCurrent }]}
          title={t.heroTitleA}
          highlight={`${t.heroTitleB} ${t.heroTitleC}`}
          subtitle={t.heroSubtitle}
          image="/images/site/love-stock.jpg"
          imageAlt={t.heroImageAlt}
          chips={
            <>
              <FloatChip icon={ICONS.star} label="Theme" value={t.heroChip1} tone="from-amber-400 to-orange-500" className="-left-4 top-8 lg:-left-8" />
              <FloatChip icon={ICONS.sparkles} label="Theme" value={t.heroChip2} tone="from-violet-500 to-fuchsia-600" className="-right-3 top-1/2 lg:-right-6" />
              <FloatChip icon={ICONS.shield} label="Core" value={t.heroChip3} className="bottom-6 left-10" />
            </>
          }
        >
          <PrimaryButton href="/register">{t.heroCta}</PrimaryButton>
          <GhostButton href="#core" dark>{t.coreTitleA} {t.coreTitleB}</GhostButton>
        </SplitHero>

        <Section tone="white">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading align="left" eyebrow="Smart Portfolios" accent="blue" title={t.whatTitleA} highlight={t.whatTitleB} />
              <p className="mt-6 text-[15px] leading-relaxed text-gray-600 lg:text-base">{t.whatBody}</p>
            </div>
            <Photo src="/images/site/stock-image-1.jpg" alt={t.heroImageAlt} />
          </div>
        </Section>

        {/* Smart Future */}
        <Section tone="ice" decor="grid">
          <SectionHeading eyebrow="Target-date" accent="cyan" title={t.futureTitleA} highlight={t.futureTitleB} subtitle={<>{t.futureBody} <strong className="text-gray-900">{t.futureBodyBold}</strong></>} />
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {YEARS.map((y, i) => (
              <div key={y} className="w-[140px] rounded-3xl bg-white p-5 shadow-[0_16px_40px_-24px_rgba(37,99,235,0.5)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400">{t.futureYearLabel}</p>
                <p className="mt-1 text-3xl font-bold tabular-nums text-gray-900">{y}</p>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-blue-50">
                  <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" style={{ width: `${40 + i * 12}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-gray-500">{t.futureDisclaimer}</p>
        </Section>

        {/* Adaptive */}
        <Section tone="ink" decor="both">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-fuchsia-400/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-fuchsia-200 ring-1 ring-inset ring-fuchsia-300/30">
                {t.alphaTag}
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                <span className="cs-text-berry">{t.alphaTitle}</span>
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-slate-300">{t.alphaBody}</p>
            </div>
            <Photo src="/images/site/happy-business.jpg" alt={t.alphaImageAlt} glow="from-fuchsia-500/40 via-violet-500/30 to-amber-300/30" />
          </div>
        </Section>

        {/* Commodities */}
        <Section tone="cream">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Photo src="/images/site/business-1.jpg" alt={t.commImageAlt} glow="from-amber-300/60 via-orange-300/40 to-rose-300/40" />
            <div>
              <SectionHeading align="left" eyebrow="Commodities" accent="amber" title={t.commTitleA} highlight={t.commTitleB} highlightClass="cs-text-sunset" />
              <p className="mt-6 text-[15px] leading-relaxed text-gray-600">
                {t.commBody}{" "}
                <Link href="/markets/commodities" className="font-semibold text-orange-600 underline underline-offset-4">{t.commLink}</Link>{" "}
                {t.commBodyEnd}
              </p>
            </div>
          </div>
        </Section>

        {/* Tomorrow */}
        <Section tone="white">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading align="left" eyebrow="Thematic" accent="violet" title={t.tomorrowTitleA} highlight={t.tomorrowTitleB} />
              <p className="mt-6 text-[15px] leading-relaxed text-gray-600">
                {t.tomorrowBody} <span className="font-semibold text-violet-700">{t.tomorrowLink}</span>.
              </p>
            </div>
            <Photo src="/images/site/business-2.jpg" alt={t.tomorrowImageAlt} glow="from-violet-500/40 via-blue-500/30 to-cyan-400/30" />
          </div>
        </Section>

        {/* Core */}
        <Section tone="mint" id="core" decor="grid">
          <SectionHeading eyebrow="Core portfolios" accent="emerald" title={t.coreTitleA} highlight={t.coreTitleB} highlightClass="cs-text-emerald" subtitle={<>{t.coreBody} <strong className="text-gray-900">{t.coreBodyBold}</strong></>} />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CORES.map((c) => (
              <div key={c.name} className="flex flex-col rounded-3xl bg-white p-6 shadow-[0_16px_40px_-24px_rgba(5,150,105,0.45)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-600">{t.coreCardEyebrow}</p>
                <h3 className="mt-1 text-lg font-bold text-gray-900">{c.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-500">{c.tag}</p>
                <div className="mt-5 flex h-2.5 overflow-hidden rounded-full bg-gray-100">
                  {c.alloc.map((p, i) => p > 0 && <div key={i} className={ALLOC_COLORS[i]} style={{ width: `${p}%` }} />)}
                </div>
                <ul className="mt-4 space-y-1.5">
                  {ALLOC_LABELS.map((l, i) => (
                    <li key={l} className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 text-gray-600"><span className={`h-2 w-2 rounded-full ${ALLOC_COLORS[i]}`} />{l}</span>
                      <span className="font-semibold tabular-nums text-gray-900">{c.alloc[i]}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-gray-500">{t.coreCardNote}</p>
        </Section>

        {/* Unique */}
        <Section tone="plum" decor="glow">
          <SectionHeading eyebrow="Only here" accent="rose" title={t.uniqueTitleA} highlight={t.uniqueTitleB} highlightClass="cs-text-berry" subtitle={t.uniqueBody} dark />
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CARDS.map((c) => (
              <div key={c.title} className="rounded-3xl border border-white/[0.08] bg-white/[0.05] p-7">
                <IconChip accent={c.accent}><Ico d={c.icon} /></IconChip>
                <h3 className="mt-6 text-lg font-bold text-white">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{c.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {c.links.map((l) => (
                    <span key={l} className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white ring-1 ring-inset ring-white/15">{l}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Features */}
        <Section tone="white">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATS.map((f) => (
              <div key={f.title} className="rounded-3xl border border-gray-200/80 bg-slate-50 p-7 transition-transform duration-300 hover:-translate-y-1">
                <IconChip accent={f.accent}><Ico d={f.icon} /></IconChip>
                <h3 className="mt-6 text-lg font-bold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{f.body}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Pick */}
        <Section tone="lavender">
          <SectionHeading eyebrow="Portfolios" accent="violet" title={t.pickTitleA} highlight={t.pickTitleB} subtitle={t.pickSub} />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PICKS.map((p) => (
              <div key={p.name} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-30px_rgba(76,29,149,0.45)]">
                <div className={`bg-gradient-to-br p-6 text-white ${p.grad}`}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">{p.theme}</p>
                  <h3 className="mt-1 text-xl font-bold">{p.name}</h3>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm leading-relaxed text-gray-600">{p.body}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs text-gray-500">{t.riskLabel}</span>
                    <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${p.riskTone}`}>{p.risk}</span>
                  </div>
                  <Link href="/register" className="mt-5 rounded-xl bg-blue-600 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-blue-500">
                    {t.pickCta}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-gray-500">{t.pickDisclaimer}</p>
        </Section>

        {/* Dividend */}
        <Section tone="sunset" decor="glow" container="max-w-5xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {t.dividendTitleA} <span className="cs-text-gold">{t.dividendTitleB}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/90">{t.dividendBody}</p>
          </div>
        </Section>

        <StartCard title={t.startTitleA} highlight={t.startTitleB} sub={t.startSub} steps={[t.step1, t.step2, t.step3]} cta={t.startCta} note={t.futureDisclaimer} />
        <Footer />
      </main>
    </PagePreloader>
  );
}
