import Link from "next/link";
import { getArticlesBySection } from "@/data/articles";

export default function ArticleHub({
  section,
  title,
  intro,
}: {
  section: string;
  title: string;
  intro: string;
}) {
  const articles = getArticlesBySection(section);
  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-24 pt-28 md:px-6">
      <h1 className="text-3xl font-extrabold text-white md:text-4xl">{title}</h1>
      <p className="mt-3 text-gray-400">{intro}</p>
      <div className="mt-10 space-y-6">
        {articles.map((a) => (
          <article
            key={a.slug}
            className="rounded-xl border border-white/10 bg-neutral-900/60 p-5"
          >
            <h2 className="text-xl font-bold text-white">
              <Link href={`/${a.section}/${a.slug}`} className="hover:underline">
                {a.h1}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              {a.metaDescription}
            </p>
            <p className="mt-3 text-xs text-gray-500">Updated: {a.updatedAt}</p>
          </article>
        ))}
        {articles.length === 0 && (
          <p className="text-gray-400">Jald hi naye articles aa rahe hain.</p>
        )}
      </div>
    </main>
  );
}
