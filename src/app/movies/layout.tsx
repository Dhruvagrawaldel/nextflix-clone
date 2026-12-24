import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Movies",
  description: "Browse popular movies with cast, storyline and OTT information.",
  alternates: { canonical: `${SITE_URL}/movies` },
  openGraph: { title: "Movies", description: "Browse popular movies with cast, storyline and OTT information.", url: `${SITE_URL}/movies` },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
