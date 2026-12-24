import type { Metadata } from "next";
import ArticleHub from "@/components/ArticleHub";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "OTT Release Updates",
  description: "Kaunsi film kab aur kahan stream hogi — confirmed, reported aur estimated jaankari alag-alag.",
  alternates: { canonical: `${SITE_URL}/ott` },
};

export default function Page() {
  return <ArticleHub section="ott" title="OTT Release Updates" intro="Kaunsi film kab aur kahan stream hogi — confirmed, reported aur estimated jaankari alag-alag." />;
}
