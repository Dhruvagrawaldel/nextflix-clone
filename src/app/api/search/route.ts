import { NextResponse } from "next/server";
import { MOVIES_DATABASE, MovieItem } from "@/data/movies";

const TMDB_GENRES: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
  10759: "Action & Adventure",
  10762: "Kids",
  10763: "News",
  10764: "Reality",
  10765: "Sci-Fi & Fantasy",
  10766: "Soap",
  10767: "Talk",
  10768: "War & Politics",
};

interface TmdbResult {
  id: number;
  title?: string;
  name?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  media_type?: string;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  genre_ids?: number[];
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() || "";
  const filterType = searchParams.get("type"); // "all" | "movie" | "tv"

  if (!query) {
    // Return default database items filtered by type
    let fallback = MOVIES_DATABASE;
    if (filterType === "movie") {
      fallback = fallback.filter((m) => m.type !== "tv");
    } else if (filterType === "tv") {
      fallback = fallback.filter((m) => m.type === "tv");
    }
    return NextResponse.json({ results: fallback, total: fallback.length });
  }

  try {
    const res = await fetch(
      `https://nxsha.screenscape.me/api/search?q=${encodeURIComponent(query)}`,
      {
        headers: {
          "Accept": "application/json",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        },
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error(`Screenscape Search API responded with ${res.status}`);
    }

    const data = await res.json();
    const rawResults: TmdbResult[] = Array.isArray(data.results) ? data.results : [];

    const mapped: MovieItem[] = rawResults
      .filter((item) => item.poster_path || item.backdrop_path || item.title || item.name)
      .map((item) => {
        const isTv = item.media_type === "tv" || (!item.title && !!item.name);
        const title = item.title || item.name || "Untitled";
        const releaseYear = (item.release_date || item.first_air_date)
          ? parseInt((item.release_date || item.first_air_date)!.split("-")[0], 10)
          : 2024;
        const genres = Array.isArray(item.genre_ids)
          ? item.genre_ids.map((gid) => TMDB_GENRES[gid]).filter(Boolean)
          : [];

        return {
          id: String(item.id),
          tmdbId: item.id,
          title,
          description: item.overview || "No overview available for this title.",
          bannerUrl: item.backdrop_path
            ? `https://image.tmdb.org/t/p/original${item.backdrop_path}`
            : item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=2070&auto=format&fit=crop",
          posterUrl: item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop",
          year: isNaN(releaseYear) ? 2024 : releaseYear,
          rating: item.vote_average ? `${Math.round(item.vote_average * 10)}%` : "95%",
          duration: isTv ? "Series" : "2h",
          genres: genres.length > 0 ? genres : [isTv ? "TV Series" : "Movie"],
          type: isTv ? "tv" : "movie",
        };
      });

    // Apply type filter if requested
    let finalResults = mapped;
    if (filterType === "movie") {
      finalResults = finalResults.filter((m) => m.type !== "tv");
    } else if (filterType === "tv") {
      finalResults = finalResults.filter((m) => m.type === "tv");
    }

    // Also include local database matches that match query
    const localMatches = MOVIES_DATABASE.filter((m) => {
      const qLower = query.toLowerCase();
      const match =
        m.title.toLowerCase().includes(qLower) ||
        m.genres.some((g) => g.toLowerCase().includes(qLower));
      if (!match) return false;
      if (filterType === "movie") return m.type !== "tv";
      if (filterType === "tv") return m.type === "tv";
      return true;
    });

    // Merge without duplicates by tmdbId / id
    const seenIds = new Set<string>();
    const combined: MovieItem[] = [];

    for (const item of [...finalResults, ...localMatches]) {
      const key = String(item.tmdbId || item.id);
      if (!seenIds.has(key)) {
        seenIds.add(key);
        combined.push(item);
      }
    }

    return NextResponse.json({ results: combined, total: combined.length });
  } catch (error) {
    console.error("Global search API error:", error);
    // Fallback to local database search on error
    const localFallback = MOVIES_DATABASE.filter((m) => {
      const qLower = query.toLowerCase();
      const match =
        m.title.toLowerCase().includes(qLower) ||
        m.genres.some((g) => g.toLowerCase().includes(qLower));
      if (!match) return false;
      if (filterType === "movie") return m.type !== "tv";
      if (filterType === "tv") return m.type === "tv";
      return true;
    });

    return NextResponse.json({ results: localFallback, total: localFallback.length });
  }
}
