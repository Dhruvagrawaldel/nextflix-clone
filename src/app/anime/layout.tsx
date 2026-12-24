import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Anime",
  description: "Browse popular anime series and movies.",
  alternates: { canonical: `${SITE_URL}/anime` },
  openGraph: { title: "Anime", description: "Browse popular anime series and movies.", url: `${SITE_URL}/anime` },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
