import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MarketPage, { MARKETS, marketText, type Market } from "@/components/site/pages/MarketPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return MARKETS.map((market) => ({ market }));
}

export async function generateMetadata({ params }: { params: Promise<{ market: string }> }): Promise<Metadata> {
  const { market } = await params;
  if (!(MARKETS as readonly string[]).includes(market)) return {};
  const t = marketText(market as Market);
  const url = `https://capsyncpro.com/markets/${market}`;
  return {
    title: `${t.crumb} — Trade & Copy ${t.crumb}`,
    description: t.heroSubtitle,
    alternates: { canonical: url },
    openGraph: { title: `Trade ${t.crumb.toLowerCase()} with CapsyncPro`, description: t.heroSubtitle, url },
  };
}

export default async function Page({ params }: { params: Promise<{ market: string }> }) {
  const { market } = await params;
  if (!(MARKETS as readonly string[]).includes(market)) notFound();
  return <MarketPage market={market as Market} />;
}
