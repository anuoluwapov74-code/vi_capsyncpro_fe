import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Set a new password for your CapsyncPro account.",
  alternates: { canonical: "https://capsyncpro.com/reset-password" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Set a New CapsyncPro Password",
    description: "Create a new password for your CapsyncPro copy trading account.",
    url: "https://capsyncpro.com/reset-password",
  },
};

export default function ResetPasswordLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
