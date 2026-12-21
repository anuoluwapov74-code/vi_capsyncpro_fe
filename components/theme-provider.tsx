"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider as NextThemesProvider } from "next-themes";

/** Public marketing pages (app/(site)) are light-only; dashboard and auth keep the user's theme. */
const SITE_ROUTES = new Set([
  "/",
  "/about",
  "/affiliate",
  "/affiliate-guide",
  "/autoguard",
  "/broker",
  "/conflict-of-interest",
  "/cookies-policy",
  "/declaration-of-consent",
  "/end-user-license-agreement",
  "/faq",
  "/leader",
  "/leader-guide",
  "/privacy-policy",
  "/risk-disclaimer",
  "/terms-of-service",
  "/user-guide",
  "/copy-trading",
  "/smart-portfolio",
  "/pro-investor",
  "/contact-us",
  "/careers",
]);

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const pathname = usePathname() || "/";
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const forcedTheme = SITE_ROUTES.has(path) || path.startsWith("/markets/") ? "light" : props.forcedTheme;
  return (
    <NextThemesProvider {...props} forcedTheme={forcedTheme}>
      {children}
    </NextThemesProvider>
  );
}
