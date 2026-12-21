import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import PagePreloader from "@/components/PagePreloader";
import ContactForm from "@/components/site/pages/ContactForm";
import { PageHero } from "@/components/site/ui";
import { Ico, ICONS } from "@/components/site/blocks";
import content from "@/lib/siteContent.json";

const t = content.contactUsPage;

export const metadata: Metadata = {
  title: "Contact Us",
  description: t.subtitle,
  alternates: { canonical: "https://capsyncpro.com/contact-us" },
  openGraph: { title: "Contact CapsyncPro", description: t.subtitle, url: "https://capsyncpro.com/contact-us" },
};

export default function ContactPage() {
  const info = [
    { icon: ICONS.mail, label: t.infoEmailLabel, value: <a href="mailto:support@capsyncpro.com" className="font-semibold text-blue-600 hover:underline">support@capsyncpro.com</a>, c: "from-blue-500 to-blue-700" },
    { icon: ICONS.clock, label: t.infoResponseLabel, value: <span className="font-semibold text-gray-900">{t.infoResponseValue}</span>, c: "from-emerald-400 to-teal-600" },
    { icon: ICONS.book, label: t.infoGuideLabel, value: <Link href="/user-guide" className="font-semibold text-violet-600 hover:underline">{t.infoGuideValue}</Link>, c: "from-violet-500 to-purple-700" },
  ];
  return (
    <PagePreloader>
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHero eyebrow={t.eyebrow} accent="cyan" title="Contact" highlight="Us" subtitle={t.subtitle} />
        <section className="relative overflow-hidden bg-[#eef4ff] py-16 lg:py-24">
          <div aria-hidden className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-violet-300/40 blur-[120px]" />
          <div className="relative mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:px-8">
            <div className="rounded-[2rem] bg-[#05070f] p-8 text-white shadow-[0_30px_70px_-40px_rgba(15,23,42,0.8)] lg:p-10">
              <h2 className="text-2xl font-bold">{t.infoTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{t.infoBody}</p>
              <ul className="mt-8 space-y-4">
                {info.map((x) => (
                  <li key={x.label} className="flex items-center gap-4 rounded-2xl bg-white p-4">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ${x.c}`}>
                      <Ico d={x.icon} />
                    </span>
                    <div className="min-w-0 text-sm">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">{x.label}</p>
                      <div className="truncate">{x.value}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
        <Footer />
      </main>
    </PagePreloader>
  );
}
