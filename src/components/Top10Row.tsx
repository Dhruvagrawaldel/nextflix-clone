"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import MoviePlayerModal from "./MoviePlayerModal";

interface TopTenItem {
  id: string;
  tmdbId?: string | number;
  title: string;
  posterUrl: string;
  type?: "movie" | "tv";
}

interface Top10RowProps {
  title: string;
  items: TopTenItem[];
}

export default function Top10Row({ title, items }: Top10RowProps) {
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
        <div
          className={cn(
            "absolute top-0 bottom-0 left-0 z-40 w-10 cursor-pointer opacity-0 transition-opacity duration-300 hover:bg-black/60 group-hover:opacity-100 flex items-center justify-center",
            !isMoved && "hidden"
          )}
          onClick={() => handleClick("left")}
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </div>

        <div
          ref={rowRef}
          className="flex items-end gap-1 md:gap-2 overflow-x-auto scrollbar-hide px-4 md:px-12 pb-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items.slice(0, 10).map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="relative flex-shrink-0 flex items-end group/card cursor-pointer"
              style={{ width: "clamp(140px, 12vw, 180px)" }}
            >
              {/* Large number */}
              <span
                className="absolute -left-2 md:-left-3 bottom-0 z-10 select-none pointer-events-none"
                style={{
                  fontSize: "clamp(80px, 8vw, 130px)",
                  fontWeight: 900,
                  lineHeight: 0.8,
                  color: "transparent",
                  WebkitTextStroke: "2px rgba(255,255,255,0.35)",
                  textShadow: "0 0 40px rgba(0,0,0,0.8)",
                  fontFamily: "Georgia, 'Times New Roman', serif",
                }}
              >
                {index + 1}
              </span>

              {/* Poster */}
              <div className="relative w-full ml-6 md:ml-8" style={{ aspectRatio: "2/3" }}>
                <Link href={`/movie/${item.id}?type=${item.type || "tv"}`}>
                  <Image
                    src={item.posterUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 120px, 160px"
                    className="object-cover rounded-lg transition-transform duration-300 group-hover/card:scale-105 shadow-lg shadow-black/50"
                  />
                </Link>

                {/* Play button overlay */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setActivePlayer(item.id);
                  }}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity bg-black/30 rounded-lg"
                >
                  <div className="w-10 h-10 rounded-full bg-white/90 text-black flex items-center justify-center hover:scale-110 transition-transform shadow-xl">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                </button>
              </div>

              {/* Player modal */}
              {activePlayer === item.id && (
                <MoviePlayerModal
                  movieId={item.id}
                  tmdbId={item.tmdbId || item.id}
                  title={item.title}
                  type={item.type || "tv"}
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

        <div
          className="absolute top-0 bottom-0 right-0 z-40 w-10 cursor-pointer opacity-0 transition-opacity duration-300 hover:bg-black/60 group-hover:opacity-100 flex items-center justify-center"
          onClick={() => handleClick("right")}
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}
