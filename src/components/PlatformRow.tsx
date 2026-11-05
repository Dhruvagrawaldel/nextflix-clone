"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import MediaCard from "./MediaCard";
import PlatformTabs, { PlatformId, PLATFORMS_LIST } from "./PlatformTabs";
import { PLATFORM_MEDIA_MAP } from "@/data/platformMedia";

export interface PlatformRowProps {
  initialPlatform?: PlatformId;
  className?: string;
}

export default function PlatformRow({
  initialPlatform = "netflix",
  className,
}: PlatformRowProps) {
  const [selectedPlatform, setSelectedPlatform] =
    useState<PlatformId>(initialPlatform);
  const [isFading, setIsFading] = useState(false);

  const rowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const currentPlatformConfig =
    PLATFORMS_LIST.find((p) => p.id === selectedPlatform) || PLATFORMS_LIST[0];

  const currentItems = PLATFORM_MEDIA_MAP[selectedPlatform] || [];

  const handleSelectPlatform = (id: PlatformId) => {
    if (id === selectedPlatform) return;
    setIsFading(true);
    setTimeout(() => {
      setSelectedPlatform(id);
      setIsFading(false);
      // Reset scroll position
      if (rowRef.current) {
        rowRef.current.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, 150);
  };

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
  }, [checkScroll, selectedPlatform]);

  const handleScroll = (direction: "left" | "right") => {
    if (!rowRef.current) return;
    const cardWidth = 410;
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
    rowRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section className={cn("relative group/platform", className)}>
      {/* Top Header: Heading on left + Platform switcher tiles on right */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <h2 className="text-[24px] md:text-[28px] font-bold text-white tracking-tight leading-tight">
          Only on {currentPlatformConfig.name}
        </h2>

        {/* Platform switcher tiles */}
        <PlatformTabs
          selectedId={selectedPlatform}
          onSelect={handleSelectPlatform}
        />
      </div>

      {/* Media Carousel */}
      <div className="relative">
        {/* Left Arrow Button */}
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label={`Scroll Only on ${currentPlatformConfig.name} left`}
            className={cn(
              "hidden md:flex absolute left-2 top-[38%] -translate-y-1/2 z-30",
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

        {/* Scrollable Row with smooth fade on platform switch */}
        <div
          ref={rowRef}
          className={cn(
            "flex gap-[10px] overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3",
            "scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none]",
            "transition-opacity duration-200",
            isFading ? "opacity-30" : "opacity-100"
          )}
          style={{ scrollbarWidth: "none" }}
        >
          {currentItems.map((item, index) => (
            <MediaCard key={`${selectedPlatform}-${item.id}-${index}`} item={item} />
          ))}
        </div>

        {/* Right Arrow Button */}
        {canScrollRight && (
          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label={`Scroll Only on ${currentPlatformConfig.name} right`}
            className={cn(
              "hidden md:flex absolute right-2 top-[38%] -translate-y-1/2 z-30",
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

        {/* Right edge gradient mask */}
        {canScrollRight && (
          <div
            className="pointer-events-none absolute right-0 top-0 bottom-3 w-16 md:w-32 bg-gradient-to-l from-[#0f0f10] to-transparent z-20"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Attribution footer */}
      <div className="mt-2 text-right">
        <span className="text-[11px] text-neutral-500 font-medium tracking-wide">
          Streaming data powered by JustWatch &amp; TMDB
        </span>
      </div>
    </section>
  );
}

