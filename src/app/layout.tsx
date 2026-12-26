import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { SiteShell } from "@/components/layout/site-shell";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Auréle — Skin, Aesthetics, Wellness",
    template: "%s — Auréle",
  },
  description:
    "Thoughtful skin and aesthetic care, guided by expertise and designed around you.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
