import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { SITE_URL, SITE_NAME } from "@/lib/site";

// ── Load Inter (actual brand font) with display:swap ─────────────
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NextFlix — Movies, Web Series, OTT Info Aur Reviews",
    template: "%s | NextFlix",
  },
  description:
    "Movies aur web series ki jaankari — cast, storyline, OTT release info aur reviews, Hindi aur English audience ke liye.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "NextFlix — Movies, Web Series, OTT Info Aur Reviews",
    description:
      "Movies aur web series ki jaankari — cast, storyline, OTT release info aur reviews.",
    type: "website",
    siteName: SITE_NAME,
    locale: "hi_IN",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark`}
    >
      <head>
        {/* ── Preconnect: only origins we actually hit early ─────── */}
        <link rel="preconnect" href="https://image.tmdb.org" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.metahub.space" />
        {/* DNS-prefetch for YouTube (player loaded lazily, not on every page) */}
        <link rel="dns-prefetch" href="https://www.youtube-nocookie.com" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/30">
        {/* ── Google Analytics — afterInteractive keeps it off critical path */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-R0E9N16EZQ"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-R0E9N16EZQ', { send_page_view: false });
          `}
        </Script>

        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        {/* Vercel Analytics — lazyOnload so it doesn't block render */}
        <Analytics />
      </body>
    </html>
  );
}
