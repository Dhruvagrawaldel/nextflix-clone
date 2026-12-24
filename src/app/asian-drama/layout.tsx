import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Asian Drama & K-Drama",
  description: "Browse popular Asian dramas and K-dramas.",
  alternates: { canonical: `${SITE_URL}/asian-drama` },
  openGraph: { title: "Asian Drama & K-Drama", description: "Browse popular Asian dramas and K-dramas.", url: `${SITE_URL}/asian-drama` },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
