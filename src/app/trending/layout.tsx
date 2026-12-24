import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trending Now",
  description: "What is trending right now in movies and web series.",
  alternates: { canonical: `${SITE_URL}/trending` },
  openGraph: { title: "Trending Now", description: "What is trending right now in movies and web series.", url: `${SITE_URL}/trending` },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
