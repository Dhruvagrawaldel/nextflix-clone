"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import MovieCard, { MovieCardData } from "@/components/MovieCard";
import { MOVIES_DATABASE } from "@/data/movies";
import { Flame, Search, Sparkles, Loader2 } from "lucide-react";

export default function AnimePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [apiResults, setApiResults] = useState<MovieCardData[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const localAnime = useMemo(() => {
    return MOVIES_DATABASE.filter(
      (m) =>
        m.genres.includes("Anime") ||
        ["attack-on-titan", "jujutsu-kaisen", "demon-slayer", "solo-leveling", "spirited-away"].includes(m.id)
    );
  }, []);

  const genres = ["All", "Action", "Supernatural", "Fantasy", "Animation", "Adventure"];

  const fetchGlobalAnime = useCallback(async (query: string) => {
    if (!query.trim()) {
      setApiResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}&type=anime`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.results)) {
          setApiResults(data.results);
        }
      }
    } catch (err) {
      console.error("Failed to fetch anime:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.trim().length > 1) {
        fetchGlobalAnime(searchTerm);
      } else {
        setApiResults([]);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [searchTerm, fetchGlobalAnime]);

  const filteredAnime = useMemo(() => {
    const baseList = apiResults.length > 0 ? apiResults : localAnime;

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
  }, [localAnime, apiResults, searchTerm, selectedGenre]);

  return (
    <div className="min-h-screen bg-background pt-24 pb-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-orange-600/20 border border-orange-500/30 text-orange-400">
                <Flame className="w-6 h-6" />
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Anime &amp; Shonen Hits
              </h1>
            </div>
            <p className="text-gray-400 text-sm">
              Stream the most celebrated Japanese anime series, movies, and seasonal releases.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-orange-400 bg-orange-950/40 border border-orange-800/40 px-3 py-1.5 rounded-full w-max">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Japanese Audio &amp; English Subs</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            {isLoading ? (
              <Loader2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-orange-500 animate-spin" />
            ) : (
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            )}
            <input
              type="text"
              placeholder="Search Attack on Titan, Jujutsu Kaisen, Solo Leveling..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-700 text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-1" aria-label="Filter anime by genre">
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                aria-pressed={selectedGenre === genre}
                aria-label={`Filter by ${genre}`}
                onClick={() => setSelectedGenre(genre)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${
                  selectedGenre === genre
                    ? "bg-orange-600 text-white shadow-md shadow-orange-600/30"
                    : "bg-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-700"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mb-6 pb-2 border-b border-neutral-800 text-xs text-neutral-400">
          <span>Showing {filteredAnime.length} popular anime titles</span>
          <span>Full episodes &amp; movies ready to stream</span>
        </div>

        {filteredAnime.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {filteredAnime.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="w-full flex justify-center">
                <MovieCard movie={item} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-neutral-400">
            <p className="text-lg">No anime found matching &quot;{searchTerm}&quot;</p>
            <p className="text-sm mt-1 text-neutral-500">
              Try searching on the main Search page for any worldwide anime title.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
