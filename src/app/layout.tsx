import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://x-playbook.psyverse.fun"),
  title: "The X Playbook · X 发布手册",
  description:
    "An operator's playbook for how the X recommendation algorithm actually works — the engagement multipliers, the pipeline, content patterns that travel, anti-patterns that kill reach, timing rules, and the founder-distribution case studies. Bilingual EN · 中文.",
  keywords: [
    "X algorithm", "Twitter algorithm", "Heavy Ranker", "engagement multipliers",
    "tweet structure", "viral patterns", "founder distribution", "crypto Twitter",
    "build in public", "audience growth", "X 算法", "推特算法",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "The X Playbook · X 发布手册" }],
    title: "The X Playbook · X 发布手册",
    description: "How the X algorithm actually works, and how to post against it.",
    url: "https://x-playbook.psyverse.fun/",
    siteName: "Psyverse", type: "website",
    locale: "en_US", alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "The X Playbook",
    description: "How the X algorithm actually works, and how to post against it.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0a0d12" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Manrope:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative min-h-screen overflow-x-hidden">
        <LangProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </LangProvider>
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
