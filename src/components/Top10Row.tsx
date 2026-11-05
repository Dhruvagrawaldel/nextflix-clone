"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import FeaturedCard, { FeaturedItem } from "./FeaturedCard";
import PosterCard, { PosterItem } from "./PosterCard";

export interface Top10Item {
  id: string;
  tmdbId?: string | number;
  title: string;
  backdropUrl?: string;
  posterUrl?: string;
  rating?: string | number;
  year?: number | string;
  type?: "movie" | "tv";
  cast?: string[];
  description?: string;
  trailerYoutubeId?: string;
  logoUrl?: string;
}

export interface Top10RowProps {
  title?: string;
  brandName?: string;
  items: Top10Item[];
  isLoading?: boolean;
  className?: string;
}

export default function Top10Row({
  title,
  brandName = "NextFlix",
  items,
  isLoading = false,
  className,
}: Top10RowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Top-right indicator state
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const displayTitle = title || `TOP 10 on ${brandName}`;

  // Auto-advance indicator dashes when playing
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 5);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const checkScroll = useCallback(() => {
    if (!rowRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
    setCanScrollLeft(scrollLeft > 20);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  }, []);

  useEffect(() => {
    checkScroll();
    const current = rowRef.current;
    if (current) {
      current.addEventListener("scroll", checkScroll, { passive: true });
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (current) current.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll, items]);

  const handleScroll = (direction: "left" | "right") => {
    if (!rowRef.current) return;
    // Scroll by card width (~380px)
    const amount = direction === "left" ? -420 : 420;
    rowRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  const firstItem = items[0];
  const remainingItems = items.slice(1, 10);

  return (
    <section className={cn("relative group/top10", className)}>
      {/* Top Header line with Title on left & Indicator + Pause button on right */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 className="text-[24px] md:text-[28px] font-bold text-white tracking-tight leading-tight">
          {displayTitle}
        </h2>

        {/* Carousel progress indicator (5 thin dashes + pause/play button) */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Carousel slide indicators">
            {Array.from({ length: 5 }).map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={activeSlide === i}
                onClick={() => setActiveSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={cn(
                  "h-[2px] transition-all duration-300 rounded-full cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none",
                  activeSlide === i
                    ? "w-7 bg-white"
                    : "w-4 bg-neutral-600 hover:bg-neutral-400"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? "Pause carousel auto-advance" : "Resume carousel auto-advance"}
            aria-pressed={isPlaying}
            className="w-7 h-7 rounded-full bg-neutral-900/90 hover:bg-neutral-800 border border-white/10 text-white flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105 focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Left Arrow Button */}
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label={`Scroll ${displayTitle} left`}
            className={cn(
              "hidden md:flex absolute left-2 top-[45%] -translate-y-1/2 z-30",
              "w-11 h-11 rounded-full",
              "bg-black/80 hover:bg-black/95 backdrop-blur-md",
              "border border-white/15 hover:border-white/40 text-white",
              "items-center justify-center shadow-2xl transition-all duration-200",
              "hover:scale-105 active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
            )}
          >
            <ChevronLeft className="w-6 h-6 text-white stroke-[2.2]" aria-hidden="true" />
          </button>
        )}

        {/* Scrollable Row */}
        <div
          ref={rowRef}
          className={cn(
            "flex gap-[12px] overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3",
            "scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none]"
          )}
          style={{ scrollbarWidth: "none" }}
        >
          {isLoading ? (
            <div className="flex gap-3 animate-pulse">
              <div className="w-[88vw] sm:w-[520px] md:w-[770px] h-[375px] rounded-2xl bg-neutral-800/80 border border-white/5" />
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="w-[220px] md:w-[250px] h-[375px] rounded-2xl bg-neutral-800/80 border border-white/5"
                />
              ))}
            </div>
          ) : (
            <>
              {/* Card 1: Expanded 770x375 Card */}
              {firstItem && <FeaturedCard item={firstItem} rank={1} />}

              {/* Cards 2-10: 250x375 Posters */}
              {remainingItems.map((item, idx) => (
                <PosterCard
                  key={`${item.id}-${idx}`}
                  item={item}
                  rank={idx + 2}
                />
              ))}
            </>
          )}
        </div>

        {/* Right Arrow Button */}
        {canScrollRight && (
          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label={`Scroll ${displayTitle} right`}
            className={cn(
              "hidden md:flex absolute right-2 top-[45%] -translate-y-1/2 z-30",
              "w-11 h-11 rounded-full",
              "bg-black/80 hover:bg-black/95 backdrop-blur-md",
              "border border-white/15 hover:border-white/40 text-white",
              "items-center justify-center shadow-2xl transition-all duration-200",
              "hover:scale-105 active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
            )}
          >
            <ChevronRight className="w-6 h-6 text-white stroke-[2.2]" aria-hidden="true" />
          </button>
        )}

        {/* Right edge gradient mask hinting more to scroll */}
        {canScrollRight && (
          <div
            className="pointer-events-none absolute right-0 top-0 bottom-3 w-16 md:w-36 bg-gradient-to-l from-[#0f0f10] to-transparent z-20"
            aria-hidden="true"
          />
        )}
      </div>
    </section>
  );
}
