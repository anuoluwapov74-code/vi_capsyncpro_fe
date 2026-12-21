import type { Metadata } from "next";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Link from "next/link";
import PagePreloader from "@/components/PagePreloader";
import Image from "next/image";
import CTASection from "@/components/site/CTASection";
import { PageHero, Section, SectionHeading, IconChip, PrimaryButton, GhostButton, type Accent } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "About CapsyncPro",
  description: "Learn about CapsyncPro — our mission to democratise copy trading for futures, options, and contracts. Meet the team building precision, transparency, and zero-commission trading.",
  alternates: { canonical: "https://capsyncpro.com/about" },
  openGraph: {
    title: "About CapsyncPro",
    description: "Our mission to democratise copy trading. Meet the team behind CapsyncPro.",
    url: "https://capsyncpro.com/about",
  },
};

const VALUES: { t: string; d: string; a: Accent; i: string }[] = [
  {
    t: "Transparency",
    d: "We believe in full visibility. Every trader’s performance, fees, and risk metrics are openly available so you can make informed decisions.",
    a: "blue",
    i: "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
  },
  {
    t: "Innovation",
    d: "From AutoGuard™ risk protection to real-time trade mirroring, we continuously build cutting-edge tools that keep you ahead.",
    a: "violet",
    i: "M13 10V3L4 14h7v7l9-11h-7z",
  },
  {
    t: "Security",
    d: "Your funds and data are protected with enterprise-grade encryption, segregated accounts, and multi-layered security protocols.",
    a: "emerald",
    i: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
  },
  {
    t: "Community",
    d: "We foster a global network of traders who learn from each other, share strategies, and grow together.",
    a: "amber",
    i: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  },
];

const REGIONS = [
  { r: "Europe", d: "CapsyncPro (Europe) Ltd., authorised and regulated by the Cyprus Securities Exchange Commission (CySEC) under license #109/10.", c: "from-blue-500 to-indigo-600" },
  { r: "United Kingdom", d: "CapsyncPro (UK) Ltd., authorised and regulated by the Financial Conduct Authority (FCA) under FRN 583263.", c: "from-violet-500 to-fuchsia-600" },
  { r: "United States", d: "CapsyncPro (USA) Ltd., authorised and regulated by SEC# 801-69167; CRD # 147179.", c: "from-cyan-400 to-sky-600" },
  { r: "Middle East", d: "CapsyncPro (ME) Limited, licensed by ADGM’s Financial Services Regulatory Authority (FSRA) under Permission Number 220073.", c: "from-amber-400 to-orange-500" },
];

const Photo = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <div className={`overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(15,23,42,0.5)] ${className}`}>
    <Image src={src} alt={alt} width={600} height={340} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
  </div>
);

export default function AboutPage() {
  return (
    <PagePreloader>
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHero
          eyebrow="About us"
          accent="cyan"
          title="About"
          highlight="CapsyncPro"
          subtitle="Democratizing copy trading for everyone"
        >
          <PrimaryButton href="/register">Get Started</PrimaryButton>
          <GhostButton href="/leader" dark>Become a leader</GhostButton>
        </PageHero>

        {/* Our Story */}
        <Section tone="white">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading align="left" eyebrow="Our Story" accent="blue" title="Built to make copy trading" highlight="accessible" />
              <p className="mt-6 leading-relaxed text-gray-600 dark:text-slate-400">
                CapsyncPro was founded with a clear mission: to make professional-grade copy trading accessible to
                everyone. We believe that every investor, regardless of experience level, should have the ability to
                mirror the strategies of top-performing traders with precision, flexibility, and transparency.
              </p>
              <p className="mt-4 leading-relaxed text-gray-600 dark:text-slate-400">
                From our early days, we set out to build a platform that bridges the gap between experienced traders and
                those looking to learn and grow their portfolios. Today, CapsyncPro serves a global community of traders
                across futures, options, and contracts.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Photo src="/images/about_1.jpg" alt="CapsyncPro team in discussion" className="aspect-[4/5]" />
              <Photo src="/images/about_2.jpg" alt="CapsyncPro annual report presentation" className="mt-10 aspect-[4/5]" />
            </div>
          </div>
        </Section>

        {/* Mission */}
        <Section tone="band" decor="glow" container="max-w-5xl">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-inset ring-white/25">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              Our Mission
            </span>
            <p className="mt-6 text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl lg:text-[2.1rem]">
              Our mission is to empower individuals worldwide to participate in financial markets by providing intuitive
              copy trading tools, real-time trade mirroring, and a transparent community of traders.
            </p>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-blue-100">
              We are committed to removing barriers to entry and ensuring that every user has the resources they need to
              make informed investment decisions.
            </p>
          </div>
        </Section>

        {/* Values */}
        <Section tone="lavender">
          <SectionHeading eyebrow="Our Values" accent="violet" title="What we" highlight="stand for" />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.t} className="rounded-3xl bg-white p-7 shadow-[0_20px_50px_-30px_rgba(76,29,149,0.4)] ring-1 ring-violet-100 transition-transform duration-300 hover:-translate-y-1 dark:bg-white/[0.04] dark:ring-white/10">
                <IconChip accent={v.a}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={v.i} />
                  </svg>
                </IconChip>
                <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white">{v.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-400">{v.d}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Team */}
        <Section tone="ink" decor="both">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 grid grid-cols-2 gap-4 lg:order-1">
              <Photo src="/images/about_3.jpg" alt="CapsyncPro team collaborating" className="aspect-[4/5]" />
              <Photo src="/images/about_4.jpg" alt="CapsyncPro team meeting" className="mt-10 aspect-[4/5]" />
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeading align="left" eyebrow="Our Team" accent="cyan" title="The people behind" highlight="CapsyncPro" dark />
              <p className="mt-6 leading-relaxed text-slate-300">
                Behind CapsyncPro is a diverse team of financial professionals, technologists, and compliance experts
                united by a shared passion for making copy trading better. Our team brings decades of combined experience
                in financial services, fintech development, and regulatory compliance.
              </p>
            </div>
          </div>
        </Section>

        {/* Global presence */}
        <Section tone="ice" decor="grid">
          <SectionHeading
            eyebrow="Global Presence"
            accent="blue"
            title="Regulated across"
            highlight="multiple jurisdictions"
            subtitle="CapsyncPro operates under strict regulatory oversight across multiple jurisdictions, ensuring the highest standards of compliance and client protection:"
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {REGIONS.map((x) => (
              <div key={x.r} className="relative overflow-hidden rounded-3xl bg-white p-7 shadow-[0_16px_40px_-24px_rgba(37,99,235,0.4)] dark:bg-[#0e1833]">
                <div className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b ${x.c}`} />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{x.r}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-400">{x.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-3xl bg-white p-8 text-center ring-1 ring-blue-100 dark:bg-white/[0.04] dark:ring-white/10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Get in Touch</h2>
            <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-gray-600 dark:text-slate-400">
              Have questions about CapsyncPro? We&apos;d love to hear from you. Reach out to our team at{" "}
              <a href="mailto:support@capsyncpro.com" className="font-semibold text-blue-600 underline underline-offset-4 dark:text-blue-400">
                support@capsyncpro.com
              </a>{" "}
              or start a conversation through our live chat.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <PrimaryButton href="/register">Get Started</PrimaryButton>
              <GhostButton href="/">Go Back Home</GhostButton>
            </div>
          </div>
        </Section>

        <CTASection />
        <Footer />
      </main>
    </PagePreloader>
  );
}
