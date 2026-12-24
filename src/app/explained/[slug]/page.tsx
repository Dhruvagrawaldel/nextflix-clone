import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleView from "@/components/ArticleView";
import { ARTICLES, getArticle } from "@/data/articles";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return ARTICLES.filter((a) => a.section === "explained").map((a) => ({
    slug: a.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle("explained", slug);
  if (!article) return {};
  const url = `${SITE_URL}/${article.section}/${article.slug}`;
  return {
    title: article.seoTitle,
    description: article.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: article.seoTitle,
      description: article.metaDescription,
      url,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.metaDescription,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle("explained", slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
