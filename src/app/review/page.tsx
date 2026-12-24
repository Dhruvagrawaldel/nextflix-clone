import type { Metadata } from "next";
import ArticleHub from "@/components/ArticleHub";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Movie Reviews (Hindi)",
  description: "Honest reviews — kahani, performances aur seedha faisla: ticket lo ya OTT ka wait karo.",
  alternates: { canonical: `${SITE_URL}/review` },
};

export default function Page() {
  return <ArticleHub section="review" title="Movie Reviews (Hindi)" intro="Honest reviews — kahani, performances aur seedha faisla: ticket lo ya OTT ka wait karo." />;
}
