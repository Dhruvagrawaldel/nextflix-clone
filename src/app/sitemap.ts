import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { MOVIES_DATABASE } from "@/data/movies";
import { ARTICLES } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/movies`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/tv`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/trending`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/anime`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/animation`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/asian-drama`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/review`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/ott`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/explained`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const articleRoutes: MetadataRoute.Sitemap = ARTICLES.map((a) => ({
    url: `${SITE_URL}/${a.section}/${a.slug}`,
    lastModified: a.updatedAt,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const seen = new Set<string>();
  const movieRoutes: MetadataRoute.Sitemap = [];
  for (const movie of MOVIES_DATABASE) {
    if (seen.has(movie.id)) continue;
    seen.add(movie.id);
    movieRoutes.push({
      url: `${SITE_URL}/movie/${encodeURIComponent(movie.id)}`,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return [...staticRoutes, ...articleRoutes, ...movieRoutes];
}
