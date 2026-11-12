"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import tmdbLoader from "@/lib/tmdbLoader";
import { cn } from "@/lib/utils";
import MoviePlayerModal from "./MoviePlayerModal";

interface ContinueWatchingItem {
  id: string;
  tmdbId?: string | number;
  title: string;
  posterUrl: string;
  bannerUrl: string;
  type?: "movie" | "tv";
  progress?: number; // 0-100
}

interface ContinueWatchingRowProps {
  title: string;
  items: ContinueWatchingItem[];
}

export default function ContinueWatchingRow({ title, items }: ContinueWatchingRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [isMoved, setIsMoved] = useState(false);
  const [activePlayer, setActivePlayer] = useState<string | null>(null);

  const handleClick = (direction: "left" | "right") => {
    setIsMoved(true);
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth * 0.75 : scrollLeft + clientWidth * 0.75;
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="relative group/row">
      <h2 className="text-white text-base md:text-xl font-semibold mb-3 px-4 md:px-12">
        {title}
      </h2>

      <div className="group relative">
        {/* Left Arrow */}
        <button
          type="button"
          aria-label="Scroll left"
          className={cn(
            "absolute top-0 bottom-0 left-0 z-40 w-10 cursor-pointer opacity-0 transition-opacity duration-300 hover:bg-black/60 group-hover:opacity-100 flex items-center justify-center rounded-r-lg focus-visible:ring-2 focus-visible:ring-white focus:outline-none",
            !isMoved && "hidden"
          )}
          onClick={() => handleClick("left")}
        >
          <ChevronLeft className="w-6 h-6 text-white" aria-hidden="true" />
        </button>

        {/* Scrollable Container */}
        <div
          ref={rowRef}
          className="flex items-stretch gap-3 overflow-x-auto scrollbar-hide px-4 md:px-12 pb-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="relative flex-shrink-0 w-[240px] md:w-[300px] rounded-xl overflow-hidden cursor-pointer group/card bg-neutral-900 border border-white/5 hover:border-white/20 transition-all duration-300 hover:scale-[1.02]"
            >
              {/* Landscape thumbnail */}
              <div className="relative w-full h-[135px] md:h-[170px]">
                <Image
                  src={item.bannerUrl}
                  alt={item.title}
                  fill
                  loader={item.bannerUrl.includes("image.tmdb.org") || item.bannerUrl.startsWith("/") ? tmdbLoader : undefined}
                  unoptimized={!item.bannerUrl.includes("image.tmdb.org") && !item.bannerUrl.startsWith("/")}
                  sizes="(max-width: 768px) 240px, 300px"
                  quality={75}
                  className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                />
                {/* Play overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover/card:bg-black/40 transition-colors flex items-center justify-center">
                  <button
                    type="button"
                    aria-label={`Play ${item.title}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setActivePlayer(item.id);
                    }}
                    className="w-12 h-12 rounded-full bg-white/90 text-black flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all duration-300 hover:scale-110 shadow-2xl focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                  >
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-[3px] bg-neutral-700">
                <div
                  className="h-full bg-red-600 rounded-r-full"
                  style={{ width: `${item.progress || ((index * 17) % 60 + 25)}%` }}
                />
              </div>

              {/* Title area */}
              <div className="px-3 py-2.5">
                <Link
                  href={`/movie/${item.id}?type=${item.type || "movie"}`}
                  className="text-white text-xs md:text-sm font-medium truncate block hover:text-gray-300 transition-colors"
                >
                  {item.title}
                </Link>
                <span className="text-neutral-500 text-[10px] md:text-[11px]">
                  {item.type === "tv" ? "Series" : "Movie"}
                </span>
              </div>

              {/* Player modal */}
              {activePlayer === item.id && (
                <MoviePlayerModal
                  movieId={item.id}
                  tmdbId={item.tmdbId || item.id}
                  title={item.title}
                  type={item.type || "movie"}
                  isOpen={true}
                  onOpenChange={(open) => {
                    if (!open) setActivePlayer(null);
                  }}
                  showButton={false}
                />
              )}
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          type="button"
          aria-label="Scroll right"
          className="absolute top-0 bottom-0 right-0 z-40 w-10 cursor-pointer opacity-0 transition-opacity duration-300 hover:bg-black/60 group-hover:opacity-100 flex items-center justify-center rounded-l-lg focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
          onClick={() => handleClick("right")}
        >
          <ChevronRight className="w-6 h-6 text-white" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
