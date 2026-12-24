import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Animation",
  description: "Browse animated movies and series for all ages.",
  alternates: { canonical: `${SITE_URL}/animation` },
  openGraph: { title: "Animation", description: "Browse animated movies and series for all ages.", url: `${SITE_URL}/animation` },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
