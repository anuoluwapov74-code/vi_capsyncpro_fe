"use client";

import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Link from "next/link";
import PagePreloader from "@/components/PagePreloader";
import CTASection from "@/components/site/CTASection";
import { PageHero, PrimaryButton, GhostButton } from "@/components/site/ui";
import { useState } from "react";
import Image from "next/image";

const leaderTabs = [
  {
    label: "Research",
    heading:
      "Oversee the market and instruments, research news and updates regularly.",
    description:
      "Leaders are always researching their preferred products, historical performance and news daily. They need to understand the risks and investment needed before moving forward with their actions.",
  },
  {
    label: "Interact",
    heading:
      "Engage with investors and share insights to build trust and grow your following.",
    description:
      "Leaders interact with their followers by sharing market analysis, trade rationale, and performance updates. Building strong relationships with investors is key to long-term success.",
  },
  {
    label: "Broadcast",
    heading:
      "Share your trading signals and strategies with investors in real-time.",
    description:
      "Leaders broadcast their trades automatically to all connected investors. Every position you open or close is instantly replicated across your followers' accounts based on their settings.",
  },
];

const faqItems = [
  {
    question: "Can anyone become a CapsyncPro Leader?",
    answer:
      "Yes, anyone with trading experience and a verified account can apply to become a CapsyncPro Leader. We review all applications to ensure quality and consistency for our investors.",
  },
  {
    question: "Can I become a Leader without being a CapsyncPro?",
    answer:
      "You need to have a CapsyncPro account to become a Leader. The registration process is quick and free, and you can apply for the Leaders Program as part of the signup process.",
  },
  {
    question: "What are the general trading hours for all the instruments?",
    answer:
      "Trading hours vary by instrument. Forex markets are open 24/5, while stock CFDs follow their respective exchange hours. Cryptocurrency markets are available 24/7.",
  },
  {
    question: "How will I become a successful Leader?",
    answer:
      "Success as a Leader comes from consistent performance, responsible risk management, and active engagement with your followers. Focus on building a strong track record over time.",
  },
  {
    question: "What are the charges for me as a new Leader with CapsyncPro?",
    answer:
      "There are no charges to become a Leader. You only pay your regular trading costs. You earn commissions from investors who copy your trades — there are no hidden fees.",
  },
  {
    question:
      "Is there a minimum amount for me to start trading with CapsyncPro?",
    answer:
      "The minimum deposit depends on the broker you choose to trade with. CapsyncPro works with multiple regulated brokers, each with their own minimum requirements.",
  },
];


export default function BecomeALeader() {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (imageId: string) => {
    setImageErrors((prev) => ({ ...prev, [imageId]: true }));
  };

  return (
    <PagePreloader>
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHero
          eyebrow="Leader Program"
          accent="violet"
          title="Become a Leader with"
          highlight="CapsyncPro"
          subtitle="CapsyncPro is one of the most transparent social trading platforms in the world, where our goal is to support investors and traders in their investment goals. Our Leader Program is open for individual traders who possess trading skills. Become a Leader today by sharing profitable signals and strategies without investors, to follow these and earn additional income."
        >
          <PrimaryButton href="/register">Create account</PrimaryButton>
          <GhostButton href="/leader-guide" dark>Read the Leader Guide</GhostButton>
        </PageHero>


        {/* What Does a Leader Do? - img2 */}
        <section className="py-16 lg:py-24 px-6 bg-white dark:bg-[#070b16]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-12 text-center">
              What Does a <span className="cs-text-ocean">Leader Do?</span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
              {/* Tabs */}
              <div className="rounded-3xl bg-slate-50 p-2 ring-1 ring-gray-200/80 dark:bg-white/[0.03] dark:ring-white/10 space-y-1">
                {leaderTabs.map((tab, index) => (
                  <button
                    key={tab.label}
                    onClick={() => setActiveTab(index)}
                    className={`w-full text-left px-6 py-5 text-base font-semibold rounded-2xl transition-all duration-200 ${
                      activeTab === index
                        ? "bg-[linear-gradient(120deg,#2563eb,#4f46e5)] text-white shadow-lg shadow-blue-600/25"
                        : "text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-white/5"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Content */}
              <div key={activeTab} className="cs-rise rounded-3xl bg-gradient-to-br from-violet-50 via-white to-blue-50 p-8 ring-1 ring-violet-100 dark:from-violet-500/10 dark:via-transparent dark:to-blue-500/10 dark:ring-white/10 lg:p-10">
                <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                  {leaderTabs[activeTab].label}
                </span>
                <h3 className="mt-4 text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4 leading-snug">
                  {leaderTabs[activeTab].heading}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6 text-sm lg:text-base">
                  {leaderTabs[activeTab].description}
                </p>
                <Link
                  href="/register"
                  className="inline-block bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-blue-600/25 hover:-translate-y-0.5"
                >
                  Open account &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>


        {/* How to Become a Leader in <span className="cs-text-ocean">3 Simple Steps</span> - img3 */}
        <section className="relative overflow-hidden py-16 lg:py-24 px-6 bg-[#f5f3ff] dark:bg-[#0f0d24]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white mb-16 text-center">
              How to Become a Leader in <span className="cs-text-ocean">3 Simple Steps</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 mb-12">
              {/* Step 1 */}
              <div className="text-center rounded-3xl bg-white p-8 shadow-[0_20px_50px_-30px_rgba(76,29,149,0.45)] dark:bg-white/[0.04]">
                <div className="flex justify-center mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Join CapsyncPro as a Leader
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  Access the Leaders Program page and signup using our free form
                  to fast-track your approval.
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center rounded-3xl bg-white p-8 shadow-[0_20px_50px_-30px_rgba(76,29,149,0.45)] dark:bg-white/[0.04]">
                <div className="flex justify-center mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Complete the Registration Process & Start Trading
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  Fill your information on our Online Application Form plus.
                  Gain access to the system and choose. &ldquo;Become a
                  Leader&rdquo;, to start trading.
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center rounded-3xl bg-white p-8 shadow-[0_20px_50px_-30px_rgba(76,29,149,0.45)] dark:bg-white/[0.04]">
                <div className="flex justify-center mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 shadow-lg flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                      />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Investors Copy your Strategy & you Get Rewarded
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  Investors copy your signals according to their capital and
                  risk management. You get paid 30% commission for every
                  successful payment systems.
                </p>
              </div>
            </div>

            <div className="text-center">
              <Link
                href="/register"
                className="inline-block bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-blue-600/25 hover:-translate-y-0.5"
              >
                Open account &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Trading Platforms - img4 + img5 */}
        <section className="py-16 lg:py-24 px-6 bg-[#eef4ff] dark:bg-[#0a1226]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-16 text-center">
              Trading <span className="cs-text-ocean">Platforms</span>
            </h2>

            {/* MT4 & MT5 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 mb-12">
              {/* MT4 */}
              <div>
                <div className="aspect-video rounded-3xl bg-white dark:bg-[#0e1833] flex items-center justify-center mb-6 overflow-hidden shadow-[0_20px_50px_-30px_rgba(37,99,235,0.5)] ring-1 ring-blue-100 dark:ring-white/10">
                  {imageErrors["mt4"] ? (
                    <span className="text-gray-400 text-sm">
                      MT4 Platform Image
                    </span>
                  ) : (
                    <Image
                      src="/images/mt4.png"
                      alt="MetaTrader 4 Platform"
                      width={600}
                      height={340}
                      className="w-full h-full object-contain p-4"
                      onError={() => handleImageError("mt4")}
                    />
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  MetaTrader 4 (MT4) Platform
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  MetaTrader 4 is a powerful trading platform designed for Forex
                  and CFD trading. MT4 offers superior charting capabilities,
                  Expert Advisors (EA) for automated trading, and a
                  user-friendly interface that&apos;s trusted by millions of
                  traders worldwide. MetaTrader 4 is a diverse platform for
                  brokers trading multiple multiple shares in the Indices
                  brokers and markets trading securities. The free version that
                  is offered here in various capabilities including alerts that
                  uses add to MT4 allowing to create views in the CapsyncPro
                  network.
                </p>
              </div>

              {/* MT5 */}
              <div>
                <div className="aspect-video rounded-3xl bg-white dark:bg-[#0e1833] flex items-center justify-center mb-6 overflow-hidden shadow-[0_20px_50px_-30px_rgba(37,99,235,0.5)] ring-1 ring-blue-100 dark:ring-white/10">
                  {imageErrors["mt5"] ? (
                    <span className="text-gray-400 text-sm">
                      MT5 Platform Image
                    </span>
                  ) : (
                    <Image
                      src="/images/mt5.png"
                      alt="MetaTrader 5 Platform"
                      width={600}
                      height={340}
                      className="w-full h-full object-contain p-4"
                      onError={() => handleImageError("mt5")}
                    />
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  MetaTrader 5 (MT5) Platform
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  MetaTrader 5 is the evolution of our industry-leading MT4
                  platform, designed for traders who want more sophisticated
                  tools and enhanced trading capabilities. MT5 offers advanced
                  trading functionality and expanded features while being one
                  trading platform that takes place in the if CapsyncPro&apos;s
                  trading pace on the live market live.
                </p>
              </div>
            </div>

            {/* Divider within section */}
            <div className="my-12 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent dark:via-blue-500/30" />

            {/* XOH & ActTrader */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
              {/* XOH */}
              <div>
                <div className="aspect-video rounded-3xl bg-white dark:bg-[#0e1833] flex items-center justify-center mb-6 overflow-hidden shadow-[0_20px_50px_-30px_rgba(37,99,235,0.5)] ring-1 ring-blue-100 dark:ring-white/10">
                  {imageErrors["xoh"] ? (
                    <span className="text-gray-400 text-sm">
                      XOH Platform Image
                    </span>
                  ) : (
                    <Image
                      src="/images/xoh.png"
                      alt="XOH Trading Platform"
                      width={600}
                      height={340}
                      className="w-full h-full object-contain p-4"
                      onError={() => handleImageError("xoh")}
                    />
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  XOH Trading Platform
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  XOH Trading Platform is our proprietary web-based platform
                  designed specifically for social trading and copy trading.
                  This platform offers real-time copy trades for novice and
                  expert traders alike, with features like portfolio management,
                  risk management, risk and speed trade portfolio management,
                  leveraged and stop-market and portfolio management. Platform
                  in the option.
                </p>
              </div>

              {/* ActTrader */}
              <div>
                <div className="aspect-video rounded-3xl bg-white dark:bg-[#0e1833] flex items-center justify-center mb-6 overflow-hidden shadow-[0_20px_50px_-30px_rgba(37,99,235,0.5)] ring-1 ring-blue-100 dark:ring-white/10">
                  {imageErrors["acttrader"] ? (
                    <span className="text-gray-400 text-sm">
                      ActTrader Platform Image
                    </span>
                  ) : (
                    <Image
                      src="/images/actrader.png"
                      alt="ActTrader Platform"
                      width={600}
                      height={340}
                      className="w-full h-full object-contain p-4"
                      onError={() => handleImageError("acttrader")}
                    />
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  ActTrader
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  ActTrader Platform is our modern copy trading platform that is
                  superior web is technology. This Platform is available
                  provides the market with fast execution, an intuitive
                  interface and comprehensive charting tools. ActTrader is built
                  with real time market management specifically for online for
                  online trading needs.
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* Reasons to Become a Leader - img6 */}
        <section className="relative overflow-hidden py-16 lg:py-24 px-6 bg-[#05070f]">
          <div aria-hidden className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-600/25 blur-[130px]" />
          <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-violet-600/20 blur-[130px]" />
          <div className="relative max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-white max-w-md leading-tight">
                Reasons to Become a Leader with <span className="cs-text-aurora">CapsyncPro</span>
              </h2>
              <Link
                href="/register"
                className="inline-block bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-blue-600/25 hover:-translate-y-0.5 self-start md:self-center shrink-0"
              >
                Open account &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.04] p-8 transition-colors hover:bg-white/[0.07]">
                <h3 className="text-xl font-bold text-white mb-3">
                  No Hidden Costs and No Monthly Payout Limits
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  There are no costs when you become a Leader and there are also
                  no limits to payout support. You only pay your day-to-day for
                  the commission you earn.
                </p>
              </div>

              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.04] p-8 transition-colors hover:bg-white/[0.07]">
                <h3 className="text-xl font-bold text-white mb-3">
                  Broker-Agnostic Platform
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Our platform works with multiple regulated brokers worldwide.
                  You can choose the one that suits you most and start your
                  journey with the investments.
                </p>
              </div>

              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.04] p-8 transition-colors hover:bg-white/[0.07]">
                <h3 className="text-xl font-bold text-white mb-3">
                  Verified Track Record
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  All Leaders are verified and all our trading strategies and
                  positions are monitored in real-time to ensure for integrity.
                </p>
              </div>

              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.04] p-8 transition-colors hover:bg-white/[0.07]">
                <h3 className="text-xl font-bold text-white mb-3">
                  Dedicated Leaders Desk
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  We provide you with a live chat for traders and a dedicated
                  VIP and support number.
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* FAQ Section - img7 */}
        <section className="py-16 lg:py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Your Questions, <span className="cs-text-ocean">answered</span>
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm lg:text-base max-w-xl mx-auto">
                Have questions about being a Leader? Find answers to the most
                common questions our members ask.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqItems.map((faq, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] overflow-hidden transition-shadow hover:shadow-[0_16px_40px_-24px_rgba(37,99,235,0.4)]"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left"
                  >
                    <span className="text-sm font-medium text-gray-900 dark:text-white pr-4">
                      {faq.question}
                    </span>
                    <span
                      className={`text-[var(--primary)] text-xl font-light shrink-0 transition-transform duration-200 ${
                        openFaq === index ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openFaq === index ? "max-h-72" : "max-h-0"
                    }`}
                  >
                    <p className="px-6 pb-5 text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
        <Footer />
      </main>
    </PagePreloader>
  );
}
