"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import MovieCard, { MovieCardData } from "@/components/MovieCard";
import { MOVIES_DATABASE } from "@/data/movies";
import { Heart, Search, Sparkles, Loader2 } from "lucide-react";

export default function AsianDramaPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [apiResults, setApiResults] = useState<MovieCardData[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const localDramas = useMemo(() => {
    return MOVIES_DATABASE.filter(
      (m) =>
        m.genres.includes("Asian Drama") ||
        ["squid-game", "crash-landing-on-you", "all-of-us-are-dead", "alice-in-borderland"].includes(m.id)
    );
  }, []);

  const genres = ["All", "Drama", "Romance", "Thriller", "Horror", "Action", "Mystery"];

  const fetchGlobalDramas = useCallback(async (query: string) => {
    if (!query.trim()) {
      setApiResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}&type=tv`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.results)) {
          setApiResults(data.results);
        }
      }
    } catch (err) {
      console.error("Failed to fetch Asian dramas:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.trim().length > 1) {
        fetchGlobalDramas(searchTerm);
      } else {
        setApiResults([]);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [searchTerm, fetchGlobalDramas]);

  const filtered = useMemo(() => {
    const baseList = apiResults.length > 0 ? apiResults : localDramas;

    return baseList.filter((item) => {
      const matchesSearch =
        !searchTerm.trim() ||
        apiResults.length > 0 ||
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.genres && item.genres.some((g) => g.toLowerCase().includes(searchTerm.toLowerCase())));

      const matchesGenre =
        selectedGenre === "All" ||
        (item.genres && item.genres.some((g) => g.toLowerCase().includes(selectedGenre.toLowerCase())));

      return matchesSearch && matchesGenre;
    });
  }, [localDramas, apiResults, searchTerm, selectedGenre]);

  return (
    <div className="min-h-screen bg-background pt-24 pb-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-pink-600/20 border border-pink-500/30 text-pink-400">
                <Heart className="w-6 h-6" />
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Asian Drama &amp; K-Series
              </h1>
            </div>
            <p className="text-gray-400 text-sm">
              Captivating Korean, Japanese, and Chinese dramas with emotional storylines and intense thrillers.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-pink-400 bg-pink-950/40 border border-pink-800/40 px-3 py-1.5 rounded-full w-max">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Seasons &amp; Episodes</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            {isLoading ? (
              <Loader2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-500 animate-spin" />
            ) : (
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            )}
            <input
              type="text"
              placeholder="Search Squid Game, Crash Landing on You, Alice in Borderland..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-700 text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-1" aria-label="Filter Asian drama by genre">
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                aria-pressed={selectedGenre === genre}
                aria-label={`Filter by ${genre}`}
                onClick={() => setSelectedGenre(genre)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${
                  selectedGenre === genre
                    ? "bg-pink-600 text-white shadow-md shadow-pink-600/30"
                    : "bg-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-700"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mb-6 pb-2 border-b border-neutral-800 text-xs text-neutral-400">
          <span>Showing {filtered.length} Asian drama titles</span>
          <span>Stream ready in HD with full episode access</span>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {filtered.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="w-full flex justify-center">
                <MovieCard movie={item} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-neutral-400">
            <p className="text-lg">No drama found matching &quot;{searchTerm}&quot;</p>
            <p className="text-sm mt-1 text-neutral-500">
              Try searching on the main Search page for any Asian drama title.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
