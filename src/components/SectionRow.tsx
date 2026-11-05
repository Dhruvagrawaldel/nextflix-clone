"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import MediaCard, { MediaCardItem } from "./MediaCard";

export interface SectionRowProps {
  title: string;
  href?: string;
  items: MediaCardItem[];
  isLoading?: boolean;
  className?: string;
}

export default function SectionRow({
  title,
  href,
  items,
  isLoading = false,
  className,
}: SectionRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    if (!rowRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
    setCanScrollLeft(scrollLeft > 20);
    // 10px buffer to account for subpixel rounding
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  }, []);

  useEffect(() => {
    checkScroll();
    const currentRef = rowRef.current;
    if (currentRef) {
      currentRef.addEventListener("scroll", checkScroll, { passive: true });
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (currentRef) {
        currentRef.removeEventListener("scroll", checkScroll);
      }
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll, items]);

  const handleScroll = (direction: "left" | "right") => {
    if (!rowRef.current) return;
    // Scroll by roughly 1 card width + gap (~410px on desktop)
    const cardWidth = 410;
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
    rowRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section className={cn("relative group/section", className)}>
      {/* Section Header */}
      <div className="mb-4">
        {href ? (
          <Link
            href={href}
            className="group/title inline-flex items-center gap-1.5 focus:outline-none"
          >
            <h2 className="text-[24px] md:text-[28px] font-bold text-white tracking-tight leading-tight">
              {title}
            </h2>
            <ChevronRight className="w-5 h-5 text-[#9ca3af] transition-transform duration-200 group-hover/title:translate-x-1" aria-hidden="true" />
          </Link>
        ) : (
          <h2 className="text-[24px] md:text-[28px] font-bold text-white tracking-tight leading-tight">
            {title}
          </h2>
        )}
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Left Arrow Button */}
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label={`Scroll ${title} left`}
            className={cn(
              "hidden md:flex absolute left-2 top-[38%] -translate-y-1/2 z-30",
              "w-11 h-11 rounded-full",
              "bg-black/75 hover:bg-black/90 backdrop-blur-md",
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
            "flex gap-[10px] overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3",
            "scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none]"
          )}
          style={{ scrollbarWidth: "none" }}
        >
          {isLoading
            ? Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={`skeleton-${idx}`}
                  className="flex-shrink-0 w-[75vw] sm:w-[340px] md:w-[400px] snap-start animate-pulse"
                >
                  <div className="aspect-[16/9] w-full rounded-[16px] bg-neutral-800/80 border border-white/5" />
                  <div className="mt-[10px] space-y-2">
                    <div className="h-4 bg-neutral-800 rounded w-3/4" />
                    <div className="h-3 bg-neutral-800/60 rounded w-1/2" />
                  </div>
                </div>
              ))
            : items.map((item, index) => (
                <MediaCard key={`${item.id}-${index}`} item={item} />
              ))}
        </div>

        {/* Right Arrow Button */}
        {canScrollRight && (
          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label={`Scroll ${title} right`}
            className={cn(
              "hidden md:flex absolute right-2 top-[38%] -translate-y-1/2 z-30",
              "w-11 h-11 rounded-full",
              "bg-black/75 hover:bg-black/90 backdrop-blur-md",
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
            className="pointer-events-none absolute right-0 top-0 bottom-3 w-16 md:w-32 bg-gradient-to-l from-[#0f0f10] to-transparent z-20"
            aria-hidden="true"
          />
        )}
      </div>
    </section>
  );
}

