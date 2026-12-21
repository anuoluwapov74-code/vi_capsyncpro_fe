import type { Metadata } from "next";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import PagePreloader from "@/components/PagePreloader";
import FAQMajor from "@/components/site/FAQMajor";
import CTASection from "@/components/site/CTASection";
import { PageHero } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "FAQ — Frequently Asked Questions",
  description: "Find answers to common questions about digital options trading, deposits, withdrawals, account verification, and more on CapsyncPro.",
  alternates: { canonical: "https://capsyncpro.com/faq" },
  openGraph: {
    title: "CapsyncPro FAQ",
    description: "Answers to the most frequently asked questions about trading, accounts, and verification on CapsyncPro.",
    url: "https://capsyncpro.com/faq",
  },
};

export default function FAQPage() {
  return (
    <PagePreloader>
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHero
          eyebrow="Help Center"
          accent="violet"
          title="Frequently Asked"
          highlight="Questions"
          subtitle="Everything you need to know about trading, accounts, deposits, and verification."
        />
        <section className="relative overflow-hidden bg-[#f5f3ff] py-6 dark:bg-[#0f0d24] lg:py-10">
          <div aria-hidden className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-violet-300/40 blur-[120px] dark:bg-violet-600/20" />
          <div className="relative">
            <FAQMajor showHeader={false} />
          </div>
        </section>
        <CTASection />
        <Footer />
      </main>
    </PagePreloader>
  );
}
