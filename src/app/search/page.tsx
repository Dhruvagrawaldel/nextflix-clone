"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search as SearchIcon, Film, Tv, Loader2, Sparkles, Play } from "lucide-react";
import MovieCard, { MovieCardData } from "@/components/MovieCard";
import MoviePlayerModal from "@/components/MoviePlayerModal";
import { MOVIES_DATABASE } from "@/data/movies";

const GENRES = [
  "All",
  "Anime",
  "Action",
  "Sci-Fi",
  "Drama",
  "Crime",
  "Comedy",
  "Animation",
  "Thriller",
  "Adventure",
  "Horror",
];

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(urlQuery);
  const [selectedType, setSelectedType] = useState<"all" | "movie" | "tv">("all");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [searchResults, setSearchResults] = useState<MovieCardData[]>(MOVIES_DATABASE);
  const [isLoading, setIsLoading] = useState(false);

  // Sync state if URL search query changes
  useEffect(() => {
    if (urlQuery !== query) {
      setQuery(urlQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlQuery]);

  const executeSearch = useCallback(
    async (q: string, type: "all" | "movie" | "tv") => {
      const trimmed = q.trim();
      if (!trimmed) {
        let items = MOVIES_DATABASE;
        if (type === "movie") items = items.filter((m) => m.type !== "tv");
        if (type === "tv") items = items.filter((m) => m.type === "tv");
        setSearchResults(items);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const typeParam = type === "all" ? "" : `&type=${type}`;
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}${typeParam}`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.results)) {
            setSearchResults(data.results);
          }
        }
      } catch (err) {
        console.error("Search fetch failed:", err);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Debounced search trigger & update URL
  useEffect(() => {
    const timer = setTimeout(() => {
      executeSearch(query, selectedType);
      // Optional: keep URL in sync without full reload
      if (query.trim() && query.trim() !== urlQuery) {
        router.replace(`/search?q=${encodeURIComponent(query.trim())}`, { scroll: false });
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, selectedType, executeSearch, router, urlQuery]);

  // Check if user input is an exact TMDB ID or IMDb ID
  const isDirectId = /^\d+$/.test(query.trim()) || /^tt\d+$/i.test(query.trim());

  // Apply genre filter on top of search results
  const filteredResults = searchResults.filter((movie) => {
    if (selectedGenre === "All") return true;
    if (selectedGenre.toLowerCase() === "anime") {
      return (
        movie.genres &&
        movie.genres.some(
          (g) => g.toLowerCase() === "anime" || g.toLowerCase() === "animation"
        )
      );
    }
    return (
      movie.genres &&
      movie.genres.some((g) => g.toLowerCase().includes(selectedGenre.toLowerCase()))
    );
  });

  return (
    <div className="min-h-screen bg-background pt-24 pb-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header Title */}
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-red-500" />
            Discover Every Movie, Web Series &amp; Anime
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Search across millions of movies, web series, and anime titles or stream directly by title, TMDB, or IMDb ID.
          </p>
        </div>

        {/* Search Bar & Media Type Switcher */}
        <div className="flex flex-col md:flex-row gap-4 mb-5 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              {isLoading ? (
                <Loader2 className="w-5 h-5 text-red-500 animate-spin" />
              ) : (
                <SearchIcon className="w-5 h-5 text-gray-400" />
              )}
            </div>
            <input
              type="text"
              placeholder="Search any movie, series, or anime (e.g. Naruto, Batman, Stranger Things, One Piece)..."
              className="w-full bg-neutral-900 border border-neutral-700 text-white rounded-xl pl-12 pr-10 py-3.5 md:py-4 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors placeholder:text-neutral-500 text-sm md:text-base"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  router.replace("/search", { scroll: false });
                }}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                aria-label="Clear search query"
              >
                ✕
              </button>
            )}
          </div>

          {/* Type Toggle: All / Movies / Web Series */}
          <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 p-1.5 rounded-xl self-start md:self-auto" role="tablist" aria-label="Media types">
            <button
              type="button"
              role="tab"
              aria-selected={selectedType === "all"}
              aria-label="Show all titles"
              onClick={() => setSelectedType("all")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${
                selectedType === "all"
                  ? "bg-red-600 text-white shadow-md shadow-red-600/30"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              All Titles
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedType === "movie"}
              aria-label="Show only movies"
              onClick={() => setSelectedType("movie")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${
                selectedType === "movie"
                  ? "bg-red-600 text-white shadow-md shadow-red-600/30"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Film className="w-3.5 h-3.5" aria-hidden="true" />
              Movies
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedType === "tv"}
              aria-label="Show only web series and anime"
              onClick={() => setSelectedType("tv")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${
                selectedType === "tv"
                  ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Tv className="w-3.5 h-3.5" aria-hidden="true" />
              Web Series &amp; Anime
            </button>
          </div>
        </div>

        {/* Genre Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-1 mb-6" aria-label="Filter by genre">
          {GENRES.map((genre) => (
            <button
              key={genre}
              type="button"
              aria-pressed={selectedGenre === genre}
              aria-label={`Filter by ${genre}`}
              onClick={() => setSelectedGenre(genre)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${
                selectedGenre === genre
                  ? "bg-white text-black font-bold shadow-sm"
                  : "bg-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-700"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Direct TMDB / IMDb ID Quick Watch Banner */}
        {isDirectId && (
          <div className="mb-8 p-4 md:p-6 bg-gradient-to-r from-red-950/60 via-neutral-900 to-purple-950/60 border border-red-500/40 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-red-600/20 text-red-400 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                Direct Title ID Detected
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white">
                Stream Title #{query.trim()} directly on NextFlix
              </h3>
              <p className="text-xs text-neutral-400">
                Instantly load and play this title by TMDB or IMDb ID in HD.
              </p>
            </div>
            <MoviePlayerModal
              movieId={query.trim()}
              tmdbId={query.trim()}
              type={selectedType === "tv" ? "tv" : "movie"}
              title={`Title #${query.trim()}`}
              buttonText="Watch Now"
              buttonClassName="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-red-600/40 hover:scale-105 transition-all cursor-pointer shrink-0"
            />
          </div>
        )}

        {/* Results Info Bar */}
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-neutral-800 text-sm">
          <p className="text-gray-400">
            {query.trim() ? (
              <>
                Found <span className="text-white font-semibold">{filteredResults.length}</span> results for &quot;
                <span className="text-red-400 font-medium">{query}</span>&quot;
              </>
            ) : (
              <>
                Browsing all featured movies, series &amp; anime (
                <span className="text-white font-semibold">{filteredResults.length}</span> titles)
              </>
            )}
          </p>
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Click Play on any card to stream instantly</span>
          </div>
        </div>

        {/* Movie / Series Cards Grid */}
        {filteredResults.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {filteredResults.map((movie, idx) => (
              <div key={`${movie.id}-${idx}`} className="w-full flex justify-center">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            {isLoading ? (
              <div className="flex flex-col items-center gap-3 text-neutral-400">
                <Loader2 className="w-8 h-8 animate-spin text-red-500" />
                <p>Searching worldwide database across movies, series &amp; anime...</p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xl text-neutral-300 font-semibold">
                  No titles found matching &quot;{query}&quot;
                </p>
                <p className="text-sm text-neutral-500">
                  Try searching for Naruto, Stranger Things, Batman, Breaking Bad, or enter a TMDB/IMDb ID directly.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background pt-32 flex justify-center items-center text-neutral-400">
          <Loader2 className="w-8 h-8 animate-spin text-red-500 mr-3" />
          <span>Loading search...</span>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
