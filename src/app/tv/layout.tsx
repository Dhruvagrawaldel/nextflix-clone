import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "TV Shows & Web Series",
  description: "Browse popular TV shows and web series with cast and episode information.",
  alternates: { canonical: `${SITE_URL}/tv` },
  openGraph: { title: "TV Shows & Web Series", description: "Browse popular TV shows and web series with cast and episode information.", url: `${SITE_URL}/tv` },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
