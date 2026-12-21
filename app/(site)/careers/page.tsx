import type { Metadata } from "next";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import PagePreloader from "@/components/PagePreloader";
import { PageHero, Section, SectionHeading, IconChip, PrimaryButton, type Accent } from "@/components/site/ui";
import { Photo, Ico, ICONS } from "@/components/site/blocks";
import content from "@/lib/siteContent.json";

const t = content.careersPage;
const CAREERS_EMAIL = "support@capsyncpro.com";

export const metadata: Metadata = {
  title: "Careers",
  description: t.heroSubtitle,
  alternates: { canonical: "https://capsyncpro.com/careers" },
  openGraph: { title: "Careers at CapsyncPro", description: t.heroSubtitle, url: "https://capsyncpro.com/careers" },
};

const PERKS: { title: string; body: string; accent: Accent; icon: string }[] = [
  { title: t.perk1Title, body: t.perk1Body, accent: "blue", icon: ICONS.home },
  { title: t.perk2Title, body: t.perk2Body, accent: "emerald", icon: ICONS.coins },
  { title: t.perk3Title, body: t.perk3Body, accent: "rose", icon: ICONS.heart },
  { title: t.perk4Title, body: t.perk4Body, accent: "amber", icon: ICONS.book },
  { title: t.perk5Title, body: t.perk5Body, accent: "violet", icon: ICONS.clock },
  { title: t.perk6Title, body: t.perk6Body, accent: "cyan", icon: ICONS.plane },
];
const ROLES = [
  { title: t.role1Title, dept: t.dept_engineering, c: "bg-blue-50 text-blue-700" },
  { title: t.role2Title, dept: t.dept_engineering, c: "bg-blue-50 text-blue-700" },
  { title: t.role3Title, dept: t.dept_design, c: "bg-violet-50 text-violet-700" },
  { title: t.role4Title, dept: t.dept_legal, c: "bg-amber-50 text-amber-700" },
  { title: t.role5Title, dept: t.dept_marketing, c: "bg-rose-50 text-rose-700" },
  { title: t.role6Title, dept: t.dept_support, c: "bg-emerald-50 text-emerald-700" },
];

export default function CareersPage() {
  return (
    <PagePreloader>
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHero eyebrow={t.hiringLabel} accent="emerald" title={t.heroTitle.replace(/ with us$/, "")} highlight="with us" subtitle={t.heroSubtitle}>
          <PrimaryButton href="#roles">{t.openPositionsHeading}</PrimaryButton>
        </PageHero>

        <Section tone="white">
          <SectionHeading eyebrow="Perks" accent="violet" title={t.whyWorkHeading} />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PERKS.map((p) => (
              <div key={p.title} className="rounded-3xl border border-gray-200/80 bg-slate-50 p-7 transition-transform duration-300 hover:-translate-y-1">
                <IconChip accent={p.accent}><Ico d={p.icon} /></IconChip>
                <h3 className="mt-6 text-lg font-bold text-gray-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{p.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section tone="cream">
          <SectionHeading eyebrow="Culture" accent="amber" title={t.lifeHeading} highlightClass="cs-text-sunset" />
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {["team_3.jpg", "team_4.jpg", "team_5.jpg", "team_6.jpg"].map((img, i) => (
              <Photo key={img} src={`/images/site/${img}`} alt="" className={`aspect-[4/5] ${i % 2 ? "lg:mt-10" : ""}`} glow="from-amber-300/40 via-rose-300/30 to-violet-300/30" />
            ))}
          </div>
        </Section>

        <Section tone="mint" id="roles">
          <SectionHeading eyebrow="Join the team" accent="emerald" title={t.openPositionsHeading} />
          <ul className="mx-auto mt-12 max-w-4xl space-y-3">
            {ROLES.map((r) => (
              <li key={r.title} className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-[0_12px_30px_-22px_rgba(5,150,105,0.5)] sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-base font-bold text-gray-900">{r.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <span className={`rounded-full px-2.5 py-0.5 font-semibold ${r.c}`}>{r.dept}</span>
                    <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-gray-600">{t.remote}</span>
                    <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-gray-600">{t.fullTime}</span>
                  </div>
                </div>
                <a
                  href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application: ${r.title}`)}`}
                  className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                  {t.apply}
                </a>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-gray-600">
            {t.noFitPrefix}{" "}
            <a href={`mailto:${CAREERS_EMAIL}`} className="font-semibold text-emerald-700 underline">{CAREERS_EMAIL}</a>{" "}
            {t.noFitSuffix}
          </p>
        </Section>
        <Footer />
      </main>
    </PagePreloader>
  );
}
