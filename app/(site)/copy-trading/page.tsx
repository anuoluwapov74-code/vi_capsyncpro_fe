import type { Metadata } from "next";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import PagePreloader from "@/components/PagePreloader";
import TradersSection from "@/components/site/TradersSecion";
import Accordion from "@/components/site/pages/Accordion";
import { Section, SectionHeading, PrimaryButton, GhostButton, IconChip, type Accent } from "@/components/site/ui";
import { SplitHero, Photo, CheckList, FloatChip, StartCard, Ico, ICONS } from "@/components/site/blocks";
import content from "@/lib/siteContent.json";

const t = content.copyTraderPage;

export const metadata: Metadata = {
  title: "CopyTrader™ — Copy Top Traders Automatically",
  description: t.heroSubtitle,
  alternates: { canonical: "https://capsyncpro.com/copy-trading" },
  openGraph: { title: "CopyTrader™ by CapsyncPro", description: t.heroSubtitle, url: "https://capsyncpro.com/copy-trading" },
};

const HOW: { title: string; body: string; accent: Accent; icon: string }[] = [
  { title: t.how1Title, body: t.how1Body, accent: "blue", icon: ICONS.search },
  { title: t.how2Title, body: t.how2Body, accent: "violet", icon: ICONS.coins },
  { title: t.how3Title, body: t.how3Body, accent: "emerald", icon: ICONS.bolt },
];

const FEATS: { title: string; body: string; accent: Accent; icon: string; tint: string }[] = [
  { title: t.feat1Title, body: t.feat1Body, accent: "blue", icon: ICONS.bolt, tint: "from-blue-50 to-white ring-blue-100" },
  { title: t.feat2Title, body: t.feat2Body, accent: "violet", icon: ICONS.pie, tint: "from-violet-50 to-white ring-violet-100" },
  { title: t.feat3Title, body: t.feat3Body, accent: "emerald", icon: ICONS.shield, tint: "from-emerald-50 to-white ring-emerald-100" },
  { title: t.feat4Title, body: t.feat4Body, accent: "amber", icon: ICONS.book, tint: "from-amber-50 to-white ring-amber-100" },
];

export default function CopyTradingPage() {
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
          image="/images/site/business-hero.jpg"
          imageAlt={t.heroImageAlt}
          chips={
            <>
              <FloatChip icon={ICONS.bolt} label="CopyTrader™" value={t.heroChip2} className="-left-4 top-8 lg:-left-8" />
              <FloatChip icon={ICONS.clock} label="Control" value={t.heroChip3} tone="from-violet-500 to-fuchsia-600" className="-right-3 bottom-8 lg:-right-6" />
            </>
          }
        >
          <PrimaryButton href="/register">{t.heroCta}</PrimaryButton>
          <GhostButton href="#how" dark>{t.heroSecondary}</GhostButton>
        </SplitHero>

        {/* What is */}
        <Section tone="white">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading align="left" eyebrow="CopyTrader™" accent="blue" title={t.whatTitleA} highlight={t.whatTitleB} />
              <p className="mt-6 text-[15px] leading-relaxed text-gray-600 lg:text-base">{t.whatBody}</p>
            </div>
            <Photo src="/images/site/connection.jpg" alt={t.heroImageAlt} glow="from-cyan-400/40 via-blue-500/30 to-violet-500/30" />
          </div>
        </Section>

        {/* How */}
        <Section tone="mint" id="how" decor="grid">
          <SectionHeading eyebrow="Three steps" accent="emerald" title={t.howTitleA} highlight={t.howTitleB} highlightClass="cs-text-emerald" subtitle={t.howSub} />
          <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {HOW.map((h, i) => (
              <li key={h.title} className="relative overflow-hidden rounded-3xl bg-white p-7 shadow-[0_16px_40px_-24px_rgba(5,150,105,0.45)]">
                <div className="flex items-center justify-between">
                  <IconChip accent={h.accent}><Ico d={h.icon} /></IconChip>
                  <span className="text-4xl font-bold text-emerald-100">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-gray-900">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{h.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* Find */}
        <Section tone="white">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Photo src="/images/site/stock-proper.jpg" alt={t.findImageAlt} glow="from-violet-500/40 via-fuchsia-400/30 to-amber-300/30" />
            <div>
              <SectionHeading align="left" eyebrow="Transparency" accent="violet" title={t.findTitleA} highlight={t.findTitleB} highlightClass="cs-text-sunset" />
              <p className="mt-6 text-[15px] leading-relaxed text-gray-600">{t.findBody}</p>
              <CheckList className="mt-6" accent="violet" items={[t.find1, t.find2, t.find3, t.find4]} />
            </div>
          </div>
        </Section>

        {/* Control */}
        <Section tone="ink" decor="both">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading align="left" eyebrow="Your account, your rules" accent="emerald" title={t.controlTitleA} highlight={t.controlTitleB} dark />
              <p className="mt-6 text-[15px] leading-relaxed text-slate-300">{t.controlBody}</p>
              <CheckList className="mt-6" dark items={[t.control1, t.control2, t.control3]} />
            </div>
            <Photo src="/images/site/happy-business.jpg" alt={t.controlImageAlt} glow="from-emerald-400/40 via-cyan-400/30 to-blue-500/30" />
          </div>
        </Section>

        {/* Leaders (live from the platform) */}
        <TradersSection />

        {/* Features */}
        <Section tone="cream">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATS.map((f) => (
              <div key={f.title} className={`rounded-3xl bg-gradient-to-br p-7 ring-1 ring-inset transition-transform duration-300 hover:-translate-y-1 ${f.tint}`}>
                <IconChip accent={f.accent}><Ico d={f.icon} /></IconChip>
                <h3 className="mt-6 text-lg font-bold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{f.body}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Pro investor teaser */}
        <Section tone="sunset" decor="glow">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {t.proTitleA} <span className="cs-text-gold">{t.proTitleB}</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90">{t.proBody}</p>
              <a href="/pro-investor" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-rose-600 shadow-lg transition-all hover:-translate-y-0.5">
                {t.proLink} <Ico d="M13 7l5 5m0 0l-5 5m5-5H6" className="h-4 w-4" />
              </a>
            </div>
            <Photo src="/images/site/pro_woman_1.jpg" alt={t.proImageAlt} glow="from-amber-300/50 via-white/20 to-fuchsia-400/40" />
          </div>
        </Section>

        {/* FAQ */}
        <Section tone="lavender">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <SectionHeading align="left" eyebrow="FAQ" accent="violet" title={t.faqTitleA} highlight={t.faqTitleB} />
              <p className="mt-6 rounded-2xl bg-white/70 p-5 text-xs leading-relaxed text-gray-500 ring-1 ring-violet-100">{t.riskNote}</p>
            </div>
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
