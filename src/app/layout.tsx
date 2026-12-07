import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";

// ── Load Inter (actual brand font) with display:swap ─────────────
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  preload: true,
});

export const metadata: Metadata = {
  title: "NextFlix - Premium Streaming",
  description:
    "Watch movies, TV shows, anime and more on NextFlix — your premium streaming destination.",
  keywords: ["streaming", "movies", "TV shows", "anime", "watch online"],
  robots: { index: true, follow: true },
  openGraph: {
    title: "NextFlix - Premium Streaming",
    description: "Watch movies, TV shows, anime and more on NextFlix.",
    type: "website",
    siteName: "NextFlix",
  },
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
        <script src="https://quge5.com/88/tag.min.js" data-zone="321797" async data-cfasync="false"></script>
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
