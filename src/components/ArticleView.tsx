import Link from "next/link";
import { ARTICLES, type Article } from "@/data/articles";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const SECTION_LABEL: Record<string, string> = {
  review: "Reviews",
  ott: "OTT Updates",
  explained: "Ending Explained",
};

function renderInline(text: string) {
  // Minimal inline formatting: **bold** and *italic*
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="text-white">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function ArticleView({ article }: { article: Article }) {
  const url = `${SITE_URL}/${article.section}/${article.slug}`;
  const related = ARTICLES.filter(
    (a) => !(a.section === article.section && a.slug === article.slug)
  ).slice(0, 4);

  return (
    <article className="mx-auto w-full max-w-3xl px-4 pb-24 pt-28 md:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.h1,
            description: article.metaDescription,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt,
            author: { "@type": "Organization", name: SITE_NAME },
            publisher: { "@type": "Organization", name: SITE_NAME },
            mainEntityOfPage: url,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/" className="hover:text-white">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/${article.section}`} className="hover:text-white">
              {SECTION_LABEL[article.section]}
            </Link>
          </li>
        </ol>
      </nav>

      <h1 className="text-3xl font-extrabold leading-tight text-white md:text-4xl">
        {article.h1}
      </h1>
      <p className="mt-3 text-sm text-gray-400">
        Last updated: {article.updatedAt}
      </p>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-gray-300 md:text-lg">
        {article.blocks.map((block, i) => {
          if (block.type === "h2") {
            return (
              <h2 key={i} className="pt-4 text-xl font-bold text-white md:text-2xl">
                {block.text}
              </h2>
            );
          }
          if (block.type === "ul") {
            return (
              <ul key={i} className="list-disc space-y-2 pl-6">
                {block.items?.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ul>
            );
          }
          return <p key={i}>{renderInline(block.text ?? "")}</p>;
        })}
      </div>

      <aside className="mt-14 border-t border-white/10 pt-8">
        <h2 className="text-xl font-bold text-white">Aage padho</h2>
        <ul className="mt-4 space-y-3">
          {related.map((a) => (
            <li key={`${a.section}/${a.slug}`}>
              <Link
                href={`/${a.section}/${a.slug}`}
                className="text-red-400 hover:text-red-300 hover:underline"
              >
                {a.h1}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </article>
  );
}
