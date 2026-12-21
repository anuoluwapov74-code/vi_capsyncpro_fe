import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import PagePreloader from "@/components/PagePreloader";
import Accordion from "@/components/site/pages/Accordion";
import PayoutEstimator from "@/components/site/pages/PayoutEstimator";
import { Section, SectionHeading, PrimaryButton, GhostButton, IconChip, type Accent } from "@/components/site/ui";
import { SplitHero, Photo, CheckList, FloatChip, StartCard, Ico, ICONS } from "@/components/site/blocks";
import content from "@/lib/siteContent.json";

const t = content.proInvestorPage;

export const metadata: Metadata = {
  title: "Pro Investor — Get Paid to Lead",
  description: t.heroSubtitle,
  alternates: { canonical: "https://capsyncpro.com/pro-investor" },
  openGraph: { title: "CapsyncPro Pro Investor program", description: t.heroSubtitle, url: "https://capsyncpro.com/pro-investor" },
};

/* Tier thresholds (copied assets, USD) and annual payout rates (% of copied assets, paid monthly) */
const TIERS = [
  { name: t.tier1Name, req: t.tier1Req, perks: [t.tier1Perk1, t.tier1Perk2], min: 10_000, rate: 0.25, icon: ICONS.star, card: "bg-white text-gray-900", chip: "from-blue-500 to-blue-700" },
  { name: t.tier2Name, req: t.tier2Req, perks: [t.tier2Perk1, t.tier2Perk2], min: 50_000, rate: 0.5, icon: ICONS.award, card: "bg-white text-gray-900", chip: "from-violet-500 to-purple-700" },
  { name: t.tier3Name, req: t.tier3Req, perks: [t.tier3Perk1, t.tier3Perk2], min: 250_000, rate: 1, icon: ICONS.gem, card: "bg-gradient-to-br from-amber-300 to-orange-400 text-gray-900", chip: "from-gray-900 to-gray-700" },
  { name: t.tier4Name, req: t.tier4Req, perks: [t.tier4Perk1, t.tier4Perk2], min: 1_000_000, rate: 1.5, icon: ICONS.crown, card: "bg-[linear-gradient(140deg,#7c3aed,#db2777)] text-white", chip: "from-amber-300 to-yellow-500" },
];

const BENS: { title: string; body: string; accent: Accent; icon: string }[] = [
  { title: t.ben1Title, body: t.ben1Body, accent: "emerald", icon: ICONS.coins },
  { title: t.ben2Title, body: t.ben2Body, accent: "violet", icon: ICONS.sparkles },
  { title: t.ben3Title, body: t.ben3Body, accent: "blue", icon: ICONS.headset },
  { title: t.ben4Title, body: t.ben4Body, accent: "amber", icon: ICONS.chart },
];

export default function ProInvestorPage() {
  return (
    <PagePreloader>
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <SplitHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Why CapsyncPro" }, { label: t.crumbCurrent }]}
          title={t.heroTitleA}
          highlight={t.heroTitleB}
          tail={t.heroTitleC}
          subtitle={t.heroSubtitle}
          image="/images/site/pro_woman_1.jpg"
          imageAlt={t.heroImageAlt}
          chips={
            <>
              <FloatChip icon={ICONS.coins} label="Rewards" value={t.heroChip1} className="-left-4 top-8 lg:-left-8" />
              <FloatChip icon={ICONS.award} label="Program" value={t.heroChip2} tone="from-amber-400 to-orange-500" className="-right-3 top-1/2 lg:-right-6" />
              <FloatChip icon={ICONS.shield} label="Status" value={t.heroChip3} tone="from-violet-500 to-fuchsia-600" className="bottom-6 left-10" />
            </>
          }
        >
          <PrimaryButton href="/register">{t.heroCta}</PrimaryButton>
          <GhostButton href="#tiers" dark>{t.heroSecondary}</GhostButton>
        </SplitHero>

        <Section tone="white">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading align="left" eyebrow="Pro Investor" accent="amber" title={t.whatTitleA} highlight={t.whatTitleB} highlightClass="cs-text-sunset" />
              <p className="mt-6 text-[15px] leading-relaxed text-gray-600 lg:text-base">{t.whatBody}</p>
            </div>
            <Photo src="/images/site/team_6.jpg" alt={t.reqImageAlt} glow="from-amber-300/50 via-orange-300/30 to-rose-300/30" />
          </div>
        </Section>

        {/* Tiers */}
        <Section tone="ink" id="tiers" decor="both">
          <SectionHeading eyebrow="Reward tiers" accent="amber" title={t.tiersTitleA} highlight={t.tiersTitleB} highlightClass="cs-text-sunset" subtitle={t.tiersSub} dark />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TIERS.map((tier, i) => {
              const light = i < 2;
              return (
                <div key={tier.name} className={`flex flex-col rounded-3xl p-7 shadow-xl shadow-black/30 ${tier.card}`}>
                  <div className="flex items-center justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white ${tier.chip}`}>
                      <Ico d={tier.icon} />
                    </span>
                    <span className={`text-xs font-semibold uppercase tracking-wider ${light ? "text-gray-400" : "opacity-70"}`}>
                      {t.tierLabel} {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold">{tier.name}</h3>
                  <p className={`mt-1 text-sm ${light ? "text-gray-500" : "opacity-80"}`}>{tier.req}</p>
                  <p className="mt-6 text-4xl font-bold tabular-nums">{tier.rate}%</p>
                  <p className={`mt-1 text-xs ${light ? "text-gray-500" : "opacity-75"}`}>{t.tierRateNote}</p>
                  <ul className={`mt-6 space-y-2 border-t pt-5 text-sm ${light ? "border-gray-100 text-gray-700" : "border-black/10"}`}>
                    {tier.perks.map((p) => (
                      <li key={p} className="flex gap-2">
                        <Ico d={ICONS.check} className="mt-0.5 h-4 w-4 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <p className="mt-8 text-center text-xs text-slate-500">{t.tiersDisclaimer}</p>
        </Section>

        {/* Estimator */}
        <Section tone="ice" decor="grid">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading align="left" eyebrow="Payout estimator" accent="blue" title={t.estTitleA} highlight={t.estTitleB} />
              <p className="mt-6 text-[15px] leading-relaxed text-gray-600">{t.estBody}</p>
            </div>
            <PayoutEstimator
              tiers={TIERS.map(({ name, min, rate }) => ({ name, min, rate }))}
              labels={{ assets: t.estAssets, tier: t.estTier, monthly: t.estMonthly, yearly: t.estYearly, below: t.estBelow, note: t.estNote }}
            />
          </div>
        </Section>

        {/* Requirements */}
        <Section tone="mint">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Photo src="/images/site/team_4.jpg" alt={t.reqImageAlt} glow="from-emerald-400/40 via-teal-300/30 to-cyan-300/30" />
            <div>
              <SectionHeading align="left" eyebrow="Eligibility" accent="emerald" title={t.reqTitleA} highlight={t.reqTitleB} highlightClass="cs-text-emerald" />
              <p className="mt-6 text-[15px] leading-relaxed text-gray-600">{t.reqBody}</p>
              <CheckList className="mt-6 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:space-y-0 sm:gap-y-3" accent="emerald" items={[t.req1, t.req2, t.req3, t.req4, t.req5, t.req6]} />
            </div>
          </div>
        </Section>

        {/* Benefits */}
        <Section tone="white">
          <SectionHeading eyebrow="Benefits" accent="violet" title={t.benTitleA} highlight={t.benTitleB} />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENS.map((b) => (
              <div key={b.title} className="rounded-3xl border border-gray-200/80 bg-slate-50 p-7 transition-transform duration-300 hover:-translate-y-1">
                <IconChip accent={b.accent}><Ico d={b.icon} /></IconChip>
                <h3 className="mt-6 text-lg font-bold text-gray-900">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{b.body}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Start as leader */}
        <Section tone="sunset" decor="glow">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {t.leaderTitleA} <span className="cs-text-gold">{t.leaderTitleB}</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90">
                {t.leaderBody}{" "}
                <Link href="/leader" className="font-semibold text-white underline underline-offset-4">{t.leaderLink}</Link>
                {t.leaderBodyMid}{" "}
                <Link href="/leader-guide" className="font-semibold text-white underline underline-offset-4">{t.leaderGuideLink}</Link>
              </p>
            </div>
            <Photo src="/images/site/stock-work.jpg" alt={t.leaderImageAlt} glow="from-amber-300/50 via-white/20 to-fuchsia-400/40" />
          </div>
        </Section>

        <Section tone="lavender">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading align="left" eyebrow="FAQ" accent="violet" title={t.faqTitleA} highlight={t.faqTitleB} />
            <Accordion
              items={[
                { q: t.faq1Q, a: t.faq1A },
                { q: t.faq2Q, a: t.faq2A },
                { q: t.faq3Q, a: t.faq3A },
                { q: t.faq4Q, a: t.faq4A },
                { q: t.faq5Q, a: t.faq5A },
              ]}
            />
          </div>
        </Section>

        <StartCard title={t.startTitleA} highlight={t.startTitleB} sub={t.startSub} steps={[t.start1, t.start2, t.start3]} cta={t.startCta} />
        <Footer />
      </main>
    </PagePreloader>
  );
}
