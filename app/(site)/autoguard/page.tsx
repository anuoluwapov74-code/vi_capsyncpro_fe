import type { Metadata } from "next";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Link from "next/link";
import PagePreloader from "@/components/PagePreloader";
import CTASection from "@/components/site/CTASection";
import { PageHero, Section, SectionHeading, IconChip, PrimaryButton, GhostButton } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "AutoGuard™ — CapsyncPro Risk Management",
  description: "AutoGuard™ by CapsyncPro automatically applies stop-loss, trailing stops, and position-size limits to every copied trade. Protect your capital while you copy the best traders.",
  alternates: { canonical: "https://capsyncpro.com/autoguard" },
  openGraph: {
    title: "AutoGuard™ — CapsyncPro Risk Management",
    description: "Automatic risk protection built into every copied trade on CapsyncPro.",
    url: "https://capsyncpro.com/autoguard",
  },
};

export default function AutoGuard() {
  return (
    <PagePreloader>
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHero
          eyebrow="AutoGuard™ Capital Protection"
          accent="emerald"
          title="Autoprotect your"
          highlight="account"
          subtitle="A protection shield for your investment capital — monitoring every Trader you copy, around the clock."
        >
          <PrimaryButton href="/register">Create account</PrimaryButton>
          <GhostButton href="/user-guide" dark>Read the guide</GhostButton>
        </PageHero>

        <Section tone="white">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-8 ring-1 ring-inset ring-emerald-100 dark:from-emerald-500/10 dark:via-transparent dark:to-teal-500/5 dark:ring-emerald-400/15 lg:p-12">
              <IconChip accent="emerald" size="lg">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </IconChip>
              <h2 className="mt-7 text-2xl font-bold text-gray-900 dark:text-white lg:text-3xl">Meet AutoGuard</h2>
              <p className="mt-4 leading-relaxed text-gray-600 dark:text-slate-400">
                AutoGuard&trade; is an account protection feature that monitors each Trader&apos;s behavior and
                automatically removes a Trader when detecting a trading strategy has deviated from its expected loss
                profile.
              </p>
              <p className="mt-4 leading-relaxed text-gray-600 dark:text-slate-400">
                AutoGuard&trade; Capital Protection is available for all investors, and it&apos;s mandatory for the users
                residing in the EU using the EU CapsyncPro platform as it creates a protection shield for your investment
                capital!
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-50 via-white to-violet-50 p-8 ring-1 ring-inset ring-blue-100 dark:from-blue-500/10 dark:via-transparent dark:to-violet-500/5 dark:ring-blue-400/15 lg:p-12">
              <IconChip accent="blue" size="lg">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </IconChip>
              <h2 className="mt-7 text-2xl font-bold text-gray-900 dark:text-white lg:text-3xl">How does it work?</h2>
              <p className="mt-4 leading-relaxed text-gray-600 dark:text-slate-400">
                The AutoGuard&trade; automatically calculates a trading exit value for the trades opened in your account
                based on your specified capital protection amount. When your threshold is hit, AutoGuard&trade; stops all
                your trading works at open positions and disable the Leader instantly.
              </p>
              <p className="mt-4 leading-relaxed text-gray-600 dark:text-slate-400">
                For detailed information about AutoGuard, please consult the autoguard guide.
              </p>
            </div>
          </div>
        </Section>

        <Section tone="ink" decor="both">
          <SectionHeading eyebrow="In three moves" accent="emerald" title="Protection that runs" highlight="on autopilot" dark />
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { n: "01", t: "Set your threshold", d: "Choose the capital protection amount you are comfortable with.", c: "from-emerald-400 to-teal-600" },
              { n: "02", t: "We monitor every trade", d: "AutoGuard™ calculates an exit value for each position opened in your account.", c: "from-cyan-400 to-sky-600" },
              { n: "03", t: "Instant protection", d: "When the threshold is hit, open positions are stopped and the Leader is disabled.", c: "from-blue-500 to-indigo-600" },
            ].map((x) => (
              <div key={x.n} className="rounded-3xl border border-white/[0.08] bg-white/[0.04] p-7">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br font-mono text-sm font-bold text-white ${x.c}`}>{x.n}</span>
                <h3 className="mt-5 text-lg font-bold text-white">{x.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{x.d}</p>
              </div>
            ))}
          </div>
        </Section>

        <CTASection />
        <Footer />
      </main>
    </PagePreloader>
  );
}
