import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify Email",
  description: "Verify your email address to activate your CapsyncPro account and start copy trading.",
  alternates: { canonical: "https://capsyncpro.com/verify-email" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Verify Your CapsyncPro Email",
    description: "Activate your CapsyncPro account by verifying your email address.",
    url: "https://capsyncpro.com/verify-email",
  },
};

export default function VerifyEmailLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
