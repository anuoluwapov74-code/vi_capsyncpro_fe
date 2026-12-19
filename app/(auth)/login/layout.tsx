import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to your CapsyncPro account and start copying expert traders in real time. Access your portfolio, manage positions, and grow with CapsyncPro.",
  alternates: { canonical: "https://capsyncpro.com/login" },
  robots: { index: true, follow: false },
  openGraph: {
    title: "Log In to CapsyncPro",
    description: "Access your CapsyncPro copy trading account.",
    url: "https://capsyncpro.com/login",
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
