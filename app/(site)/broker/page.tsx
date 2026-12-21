import type { Metadata } from "next";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Link from "next/link";
import PagePreloader from "@/components/PagePreloader";
import { PageHero, Section, SectionHeading, IconChip, PrimaryButton, GhostButton, type Accent } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Broker Integrations — CapsyncPro",
  description: "CapsyncPro integrates with E-Trade, Webull, TD Ameritrade, Interactive Brokers, Schwab, and more. Connect your existing broker account and start copy trading instantly.",
  alternates: { canonical: "https://capsyncpro.com/broker" },
  openGraph: {
    title: "Broker Integrations — CapsyncPro",
    description: "Connect E-Trade, Webull, Schwab, and more to start copy trading on CapsyncPro.",
    url: "https://capsyncpro.com/broker",
  },
};

const BENEFITS: { t: string; d: string; stat: string; a: Accent; i: string; tint: string }[] = [
  { t: "Boost Trading Volume", d: "Increase trading volume by 100% and tap into new revenue streams.", stat: "+100%", a: "blue", i: "M3 17l6-6 4 4 8-8M14 7h7v7", tint: "bg-gradient-to-br from-blue-50 to-sky-50 ring-blue-100 dark:from-blue-500/10 dark:to-transparent dark:ring-blue-400/15" },
  { t: "Enhance Client Retention", d: "Reduce client churn by 60% with our platform.", stat: "-60%", a: "violet", i: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z", tint: "bg-gradient-to-br from-violet-50 to-fuchsia-50 ring-violet-100 dark:from-violet-500/10 dark:to-transparent dark:ring-violet-400/15" },
  { t: "Expand Your Offerings", d: "Add social and signals trading alongside your existing trading capabilities.", stat: "+Social", a: "cyan", i: "M12 6v6m0 0v6m0-6h6m-6 0H6", tint: "bg-gradient-to-br from-cyan-50 to-teal-50 ring-cyan-100 dark:from-cyan-500/10 dark:to-transparent dark:ring-cyan-400/15" },
  { t: "Lower Acquisition Cost", d: "Cut down acquisition expenses by up to 40%.", stat: "-40%", a: "amber", i: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z", tint: "bg-gradient-to-br from-amber-50 to-orange-50 ring-amber-100 dark:from-amber-500/10 dark:to-transparent dark:ring-amber-400/15" },
];

const SOLUTIONS: { t: string; d: string; a: Accent; i: string; bar: string }[] = [
  { t: "API Integration", d: "Seamlessly incorporate our technology into your existing trading infrastructure whilst ensuring you get the complete copy trading capabilities.", a: "blue", i: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4", bar: "from-blue-500 to-sky-400" },
  { t: "Custom Development", d: "We tailor our solutions specifically to your business needs, providing you with the freedom to achieve your goals.", a: "violet", i: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z", bar: "from-violet-500 to-fuchsia-400" },
  { t: "Marketing and Sales Support", d: "We offer you the benefit of our expertise in social trader acquisition and retention to help you maximize your customer base effectively.", a: "rose", i: "M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z", bar: "from-rose-500 to-amber-400" },
];

export default function BrokerPartnership() {
  return (
    <PagePreloader>
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHero
          eyebrow="Broker Partnerships"
          accent="amber"
          title="Rewrite the Rules of"
          highlight="Brokerage"
          subtitle="You can be the first brokerage industry innovation. With CapsyncPro, alongside your Traders and restart your profits manifold."
        >
          <PrimaryButton href="/register">Book a meeting with us</PrimaryButton>
          <GhostButton href="mailto:support@capsyncpro.com" dark>Contact partnerships</GhostButton>
        </PageHero>

        {/* Why partner */}
        <Section tone="white">
          <SectionHeading
            eyebrow="Why partner"
            accent="blue"
            title="Why Partner With"
            highlight="CapsyncPro?"
            subtitle="Adaptation and Acquisitions are the best formula for automated solutions."
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b) => (
              <div key={b.t} className={`rounded-3xl p-7 ring-1 ring-inset transition-transform duration-300 hover:-translate-y-1 ${b.tint}`}>
                <IconChip accent={b.a}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={b.i} />
                  </svg>
                </IconChip>
                <p className="mt-6 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">{b.stat}</p>
                <h3 className="mt-1 text-base font-bold text-gray-900 dark:text-white">{b.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-400">{b.d}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* How it works */}
        <Section tone="ink" decor="both">
          <SectionHeading eyebrow="Onboarding" accent="cyan" title="How it" highlight="works" dark />
          <ol className="relative mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div aria-hidden className="absolute left-[16%] right-[16%] top-7 hidden h-px bg-gradient-to-r from-cyan-400/0 via-cyan-400/60 to-cyan-400/0 md:block" />
            {[
              { n: "1", t: "Technical Setup", d: <span>7-9 days</span>, c: "from-blue-500 to-indigo-600" },
              {
                n: "2",
                t: "Launch Preparation",
                d: (
                  <Link href="/register" className="font-medium text-cyan-300 hover:text-cyan-200">
                    Become an affiliate &rarr;
                  </Link>
                ),
                c: "from-violet-500 to-fuchsia-600",
              },
              { n: "3", t: "Go Live", d: <span>Launch copy trading to your clients</span>, c: "from-cyan-400 to-teal-600" },
            ].map((x) => (
              <li key={x.n} className="relative text-center">
                <span className={`relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-lg font-bold text-white shadow-lg ring-8 ring-[#05070f] ${x.c}`}>
                  {x.n}
                </span>
                <h3 className="mt-5 text-xl font-bold text-white">{x.t}</h3>
                <p className="mt-2 text-sm text-slate-400">{x.d}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* B2B solutions */}
        <Section tone="ice" decor="grid">
          <SectionHeading eyebrow="Solutions" accent="violet" title="Our B2B" highlight="Solutions" />
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SOLUTIONS.map((x) => (
              <div key={x.t} className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-[0_16px_40px_-24px_rgba(37,99,235,0.45)] dark:bg-[#0e1833]">
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${x.bar}`} />
                <IconChip accent={x.a} size="lg">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={x.i} />
                  </svg>
                </IconChip>
                <h3 className="mt-6 text-lg font-bold text-gray-900 dark:text-white">{x.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-400">{x.d}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Ready + contact */}
        <Section tone="band" decor="glow" container="max-w-5xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to transform your <span className="text-cyan-200">Brokerage</span>?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-blue-100">
              Join the leading brokers who have already partnered with CapsyncPro. Let&apos;s grow together.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/register"
                className="rounded-full bg-white px-9 py-3.5 text-sm font-semibold text-blue-700 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Get started now &rarr;
              </Link>
            </div>
            <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-white/20 bg-white/10 p-7 backdrop-blur-md">
              <h3 className="text-2xl font-bold text-white">Contact Us</h3>
              <p className="mt-3 text-sm leading-relaxed text-blue-50">
                Have questions about our broker partnership program? Reach out to our partnerships team and we&apos;ll
                get back to you within 24 hours.
              </p>
              <Link href="mailto:support@capsyncpro.com" className="mt-4 inline-block font-semibold text-white underline underline-offset-4">
                support@capsyncpro.com
              </Link>
            </div>
          </div>
        </Section>

        <Footer />
      </main>
    </PagePreloader>
  );
}
