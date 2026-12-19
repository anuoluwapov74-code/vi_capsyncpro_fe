import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become a Leader Trader — CapsyncPro",
  description: "Share your trading expertise on CapsyncPro and earn from your followers. Apply to become a Leader Trader, set your strategy, and let others copy your success.",
  alternates: { canonical: "https://capsyncpro.com/leader" },
  openGraph: {
    title: "Become a Leader Trader on CapsyncPro",
    description: "Share your trades, earn from followers, and grow your reputation on CapsyncPro.",
    url: "https://capsyncpro.com/leader",
  },
};

export default function LeaderLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
