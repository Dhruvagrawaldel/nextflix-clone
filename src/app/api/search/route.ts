import { NextResponse } from "next/server";
import { MOVIES_DATABASE, MovieItem } from "@/data/movies";

interface CinemetaResult {
  id: string;
  imdb_id?: string;
  type?: string;
  name?: string;
  title?: string;
  releaseInfo?: string;
  year?: string | number;
  poster?: string | null;
  background?: string | null;
  description?: string;
  overview?: string;
  genres?: string[];
  imdbRating?: string | number;
  runtime?: string;
  mappedType?: "movie" | "tv";
}

interface ImdbSuggestion {
  id: string; // "tt1234567"
  l?: string; // Title
  q?: string; // Type like "feature", "TV series"
  qid?: string; // "movie", "tvSeries"
  y?: number; // Year
  i?: {
    imageUrl?: string;
  };
}

function scoreRelevance(title: string, query: string, isLocal = false): number {
  const t = title.toLowerCase().trim();
  const q = query.toLowerCase().trim();
  let score = isLocal ? 35 : 0;

  if (t === q) {
    score += 100;
  } else if (t.startsWith(q)) {
    score += 75;
  } else if (t.includes(` ${q}`) || t.includes(`: ${q}`) || t.includes(` - ${q}`)) {
    score += 55;
  } else if (t.includes(q)) {
    score += 35;
  } else {
    // Check individual word matches
    const qWords = q.split(/\s+/).filter((w) => w.length > 2);
    const matchedWords = qWords.filter((w) => t.includes(w));
    score += matchedWords.length * 10;
  }

  return score;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() || "";
  const filterType = searchParams.get("type"); // "all" | "movie" | "tv" | "anime"

  if (!query) {
    let fallback = MOVIES_DATABASE;
    if (filterType === "movie") {
      fallback = fallback.filter((m) => m.type !== "tv");
    } else if (filterType === "tv") {
      fallback = fallback.filter((m) => m.type === "tv");
    } else if (filterType === "anime") {
      fallback = fallback.filter(
        (m) =>
          m.genres.some((g) => g.toLowerCase() === "anime" || g.toLowerCase() === "animation")
      );
    }
    return NextResponse.json({ results: fallback, total: fallback.length });
  }

  const qLower = query.toLowerCase();

  // 1. Local Database Matches
  const localMatches = MOVIES_DATABASE.filter((m) => {
    const match =
      m.title.toLowerCase().includes(qLower) ||
      m.genres.some((g) => g.toLowerCase().includes(qLower)) ||
      (m.director && m.director.toLowerCase().includes(qLower)) ||
      (m.cast && m.cast.some((c) => c.toLowerCase().includes(qLower))) ||
      (m.description && m.description.toLowerCase().includes(qLower));

    if (!match) return false;
    if (filterType === "movie" && m.type === "tv") return false;
    if (filterType === "tv" && m.type !== "tv") return false;
    if (
      filterType === "anime" &&
      !m.genres.some((g) => g.toLowerCase() === "anime" || g.toLowerCase() === "animation")
    ) {
      return false;
    }
    return true;
  });

  // 2. Fetch Cinemeta Catalog & IMDb Suggestions in parallel
  const fetches: Promise<CinemetaResult[]>[] = [];

  // Movie catalog
  if (filterType !== "tv") {
    fetches.push(
      fetch(
        `https://v3-cinemeta.strem.io/catalog/movie/top/search=${encodeURIComponent(query)}.json`,
        {
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: AbortSignal.timeout(4500),
        }
      )
        .then((r) => r.json())
        .then((d) =>
          Array.isArray(d.metas)
            ? d.metas.map((m: CinemetaResult) => ({ ...m, mappedType: "movie" as const }))
            : []
        )
        .catch(() => [])
    );
  }

  // Series catalog (TV & Anime Series)
  if (filterType !== "movie") {
    fetches.push(
      fetch(
        `https://v3-cinemeta.strem.io/catalog/series/top/search=${encodeURIComponent(query)}.json`,
        {
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: AbortSignal.timeout(4500),
        }
      )
        .then((r) => r.json())
        .then((d) =>
          Array.isArray(d.metas)
            ? d.metas.map((m: CinemetaResult) => ({ ...m, mappedType: "tv" as const }))
            : []
        )
        .catch(() => [])
    );
  }

  // IMDb Suggestion API for high-precision real-time autocomplete
  const cleanAlpha = qLower.replace(/[^a-z0-9]/g, "");
  if (cleanAlpha.length >= 2) {
    const firstChar = cleanAlpha[0];
    fetches.push(
      fetch(
        `https://v3.sg.media-imdb.com/suggestion/${firstChar}/${encodeURIComponent(cleanAlpha)}.json`,
        {
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: AbortSignal.timeout(3500),
        }
      )
        .then((r) => r.json())
        .then((d) => {
          if (!Array.isArray(d.d)) return [];
          return d.d
            .filter((item: ImdbSuggestion) => item.id && item.id.startsWith("tt") && item.l)
            .map((item: ImdbSuggestion) => {
              const isTv =
                item.qid === "tvSeries" ||
                item.qid === "tvMiniSeries" ||
                item.q === "TV series" ||
                item.q === "TV mini series";
              return {
                id: item.id,
                name: item.l,
                year: item.y,
                releaseInfo: item.y ? String(item.y) : undefined,
                poster: item.i?.imageUrl || null,
                mappedType: (isTv ? "tv" : "movie") as "movie" | "tv",
              };
            });
        })
        .catch(() => [])
    );
  }

  const fetchedArrays = await Promise.allSettled(fetches);
  const rawResults: CinemetaResult[] = [];

  for (const res of fetchedArrays) {
    if (res.status === "fulfilled" && Array.isArray(res.value)) {
      rawResults.push(...res.value);
    }
  }

  // 3. Map Cinemeta & IMDb items to standard MovieItem
  const externalMapped: MovieItem[] = rawResults
    .filter((item) => item.id && (item.name || item.title))
    .map((item) => {
      const isTv = item.mappedType === "tv" || item.type === "series" || item.type === "tv";
      const title = (item.name || item.title || "Untitled").trim();

      const yearParsed = parseInt(
        String(item.releaseInfo || item.year || "2024").split(/[-–]/)[0],
        10
      );
      const year = isNaN(yearParsed) ? 2024 : yearParsed;

      const rawGenres: string[] = Array.isArray(item.genres) ? item.genres : [];

      const isAnime =
        rawGenres.some(
          (g) => g.toLowerCase() === "anime" || g.toLowerCase() === "animation"
        ) ||
        qLower.includes("anime") ||
        /(naruto|bleach|one piece|jujutsu|titan|demon slayer|death note|dragon ball|my hero academia|chainsaw man|hunter x hunter|tokyo ghoul|evangelion|fullmetal|ghibli|spirited away|solo leveling|haikyuu|inuyasha|frieren|dandadan|blue lock|vinland)/i.test(
          title
        );

      const genres = [...rawGenres];
      if (isAnime && !genres.some((g) => g.toLowerCase() === "anime")) {
        genres.unshift("Anime");
      }
      if (isAnime && !genres.some((g) => g.toLowerCase() === "animation")) {
        genres.push("Animation");
      }
      if (genres.length === 0) {
        genres.push(isTv ? "TV Series" : "Movie");
      }

      const posterUrl =
        item.poster ||
        (item.id.startsWith("tt")
          ? `https://images.metahub.space/poster/medium/${item.id}/img`
          : "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop");

      const bannerUrl =
        item.background ||
        (item.id.startsWith("tt")
          ? `https://images.metahub.space/background/medium/${item.id}/img`
          : posterUrl);

      const rating = item.imdbRating
        ? `${Math.round(parseFloat(String(item.imdbRating)) * 10)}%`
        : "94%";

      return {
        id: item.id,
        tmdbId: item.id,
        title,
        description:
          item.description ||
          item.overview ||
          `Stream ${title} in full HD with multiple server options.`,
        bannerUrl,
        posterUrl,
        year,
        rating,
        duration: isTv ? "Series" : item.runtime || "2h",
        genres,
        type: isTv ? "tv" : "movie",
      };
    });

  // Filter external results if needed
  let filteredExternal = externalMapped;
  if (filterType === "movie") {
    filteredExternal = filteredExternal.filter((m) => m.type !== "tv");
  } else if (filterType === "tv") {
    filteredExternal = filteredExternal.filter((m) => m.type === "tv");
  } else if (filterType === "anime") {
    filteredExternal = filteredExternal.filter((m) =>
      m.genres.some((g) => g.toLowerCase() === "anime" || g.toLowerCase() === "animation")
    );
  }

  // 4. Combine Local + External with deduplication and relevance ranking
  const seenIds = new Set<string>();
  const seenTitles = new Set<string>();
  const scoredItems: { item: MovieItem; score: number }[] = [];

  // Local matches first
  for (const item of localMatches) {
    const idKey = String(item.id).toLowerCase();
    const titleKey = `${item.title.toLowerCase()}::${item.type}`;
    if (!seenIds.has(idKey) && !seenTitles.has(titleKey)) {
      seenIds.add(idKey);
      seenTitles.add(titleKey);
      scoredItems.push({
        item,
        score: scoreRelevance(item.title, query, true),
      });
    }
  }

  // External results next
  for (const item of filteredExternal) {
    const idKey = String(item.id).toLowerCase();
    const titleKey = `${item.title.toLowerCase()}::${item.type}`;
    if (!seenIds.has(idKey) && !seenTitles.has(titleKey)) {
      seenIds.add(idKey);
      seenTitles.add(titleKey);
      scoredItems.push({
        item,
        score: scoreRelevance(item.title, query, false),
      });
    }
  }

  // Sort descending by score
  scoredItems.sort((a, b) => b.score - a.score);

  const finalResults = scoredItems.map((s) => s.item);

  return NextResponse.json({
    results: finalResults,
    total: finalResults.length,
  });
}
