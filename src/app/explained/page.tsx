import type { Metadata } from "next";
import ArticleHub from "@/components/ArticleHub";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ending Explained",
  description: "Filmon ke climax aur twist ka matlab, spoiler warning ke saath, Hindi mein.",
  alternates: { canonical: `${SITE_URL}/explained` },
};

export default function Page() {
  return <ArticleHub section="explained" title="Ending Explained" intro="Filmon ke climax aur twist ka matlab, spoiler warning ke saath, Hindi mein." />;
}
