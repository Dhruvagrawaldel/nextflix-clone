"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import MovieCard, { MovieCardData } from "@/components/MovieCard";
import { MOVIES_DATABASE } from "@/data/movies";
import { Clapperboard, Search, Sparkles, Loader2 } from "lucide-react";

export default function AnimationPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [apiResults, setApiResults] = useState<MovieCardData[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const localAnimations = useMemo(() => {
    return MOVIES_DATABASE.filter(
      (m) =>
        m.genres.includes("Animation") ||
        ["spider-man-across-the-spider-verse", "arcane", "coco", "spirited-away"].includes(m.id)
    );
  }, []);

  const genres = ["All", "Action", "Adventure", "Family", "Sci-Fi", "Fantasy"];

  const fetchGlobalAnimation = useCallback(async (query: string) => {
    if (!query.trim()) {
      setApiResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.results)) {
          setApiResults(data.results);
        }
      }
    } catch (err) {
      console.error("Failed to fetch animation:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.trim().length > 1) {
        fetchGlobalAnimation(searchTerm);
      } else {
        setApiResults([]);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [searchTerm, fetchGlobalAnimation]);

  const filtered = useMemo(() => {
    const baseList = apiResults.length > 0 ? apiResults : localAnimations;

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
  }, [localAnimations, apiResults, searchTerm, selectedGenre]);

  return (
    <div className="min-h-screen bg-background pt-24 pb-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-cyan-600/20 border border-cyan-500/30 text-cyan-400">
                <Clapperboard className="w-6 h-6" />
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Animation &amp; CGI Masterpieces
              </h1>
            </div>
            <p className="text-gray-400 text-sm">
              From Pixar and Studio Ghibli to Sony Animation and riotous CGI marvels.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-3 py-1.5 rounded-full w-max">
            <Sparkles className="w-3.5 h-3.5" />
            <span>4K Ultra HD &amp; Dolby Atmos</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            {isLoading ? (
              <Loader2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-500 animate-spin" />
            ) : (
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            )}
            <input
              type="text"
              placeholder="Search Spider-Verse, Arcane, Coco, Toy Story..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-700 text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-1" aria-label="Filter animation by genre">
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                aria-pressed={selectedGenre === genre}
                aria-label={`Filter by ${genre}`}
                onClick={() => setSelectedGenre(genre)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${
                  selectedGenre === genre
                    ? "bg-cyan-600 text-white shadow-md shadow-cyan-600/30"
                    : "bg-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-700"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mb-6 pb-2 border-b border-neutral-800 text-xs text-neutral-400">
          <span>Showing {filtered.length} animated titles</span>
          <span>Stream ready in high fidelity</span>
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
            <p className="text-lg">No animation found matching &quot;{searchTerm}&quot;</p>
            <p className="text-sm mt-1 text-neutral-500">
              Try searching on the main Search page for any animated title.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
