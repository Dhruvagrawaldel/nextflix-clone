"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import tmdbLoader from "@/lib/tmdbLoader";
import { Star, Play, Film } from "lucide-react";
import { cn } from "@/lib/utils";
import RankBadge from "./RankBadge";
import TrailerModal from "./TrailerModal";

export interface FeaturedItem {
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

export interface FeaturedCardProps {
  item: FeaturedItem;
  rank?: number;
  className?: string;
}

export default function FeaturedCard({
  item,
  rank = 1,
  className,
}: FeaturedCardProps) {
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const formattedRating =
    item.rating !== undefined && item.rating !== null
      ? typeof item.rating === "number"
        ? item.rating.toFixed(1)
        : item.rating.toString().replace("%", "")
      : null;

  const targetHref = `/movie/${item.id}?type=${item.type || "movie"}&title=${encodeURIComponent(
    item.title
  )}${item.tmdbId ? `&tmdb=${encodeURIComponent(item.tmdbId)}` : ""}${
    item.posterUrl ? `&poster=${encodeURIComponent(item.posterUrl)}` : ""
  }${
    item.backdropUrl ? `&banner=${encodeURIComponent(item.backdropUrl)}` : ""
  }${item.year ? `&year=${item.year}` : ""}${
    item.description ? `&overview=${encodeURIComponent(item.description)}` : ""
  }`;

  return (
    <>
      <div
        className={cn(
          "group block flex-shrink-0 w-[88vw] sm:w-[520px] md:w-[770px] snap-start",
          className
        )}
      >
        {/* Main 770x375 Card Box */}
        <div
          className={cn(
            "relative w-full h-[375px] rounded-2xl overflow-hidden bg-neutral-900",
            "border border-white/10 group-hover:border-white/30",
            "transition-all duration-300 ease-out",
            "group-hover:scale-[1.01]"
          )}
        >
          {/* Top-Left Rank Badge */}
          <RankBadge rank={rank} />

          {/* Backdrop Image */}
          {!imgError && item.backdropUrl ? (
            <Image
              src={item.backdropUrl}
              alt={item.title}
              fill
              loader={item.backdropUrl.includes("image.tmdb.org") || item.backdropUrl.startsWith("/") ? tmdbLoader : undefined}
              unoptimized={!item.backdropUrl.includes("image.tmdb.org") && !item.backdropUrl.startsWith("/")}
              sizes="(max-width: 640px) 88vw, (max-width: 1024px) 520px, 770px"
              loading="lazy"
              quality={75}
              onError={() => setImgError(true)}
              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-black flex items-center justify-center">
              <Film className="w-16 h-16 text-neutral-600" />
            </div>
          )}

          {/* Gradient Overlay for dark backdrop and legible text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent pointer-events-none" />

          {/* Bottom-left Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10 flex flex-col justify-end max-w-xl">
            {/* Title / Logo */}
            <Link href={targetHref} className="focus:outline-none">
              <h2 className="text-3xl md:text-5xl font-black text-red-600 uppercase tracking-wider drop-shadow-md transition-colors group-hover:text-red-500 font-sans">
                {item.title}
              </h2>
            </Link>

            {/* Cast line */}
            {item.cast && item.cast.length > 0 && (
              <p className="text-xs md:text-sm text-gray-400 mt-2 line-clamp-1">
                {item.cast.join(", ")}
              </p>
            )}

            {/* 2-line description in light gray */}
            {item.description && (
              <p className="text-xs md:text-sm text-gray-300 mt-2 line-clamp-2 leading-relaxed">
                {item.description}
              </p>
            )}

            {/* "See trailer" Button */}
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsTrailerOpen(true);
                }}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded-lg",
                  "bg-white/20 hover:bg-white/30 active:bg-white/40",
                  "backdrop-blur-md border border-white/20 text-white",
                  "text-xs md:text-sm font-bold shadow-lg transition-all duration-200",
                  "hover:scale-105 active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                )}
                aria-label={`See trailer for ${item.title}`}
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>See trailer</span>
              </button>

              <Link
                href={targetHref}
                aria-label={`View details for ${item.title}`}
                className="text-xs text-gray-300 hover:text-white underline underline-offset-4 ml-2 focus-visible:ring-2 focus-visible:ring-white focus:outline-none rounded"
              >
                View details
              </Link>
            </div>
          </div>
        </div>

        {/* Below Card Details */}
        <div className="mt-2.5 space-y-1">
          <Link href={targetHref}>
            <h3 className="text-[16px] font-semibold text-white truncate group-hover:text-[#e50914] transition-colors duration-200">
              {item.title}
            </h3>
          </Link>
          <div className="text-[13px] text-[#9ca3af] flex items-center gap-1.5 leading-normal">
            {formattedRating && (
              <>
                <span className="inline-flex items-center gap-1 text-gray-300 font-medium">
                  <Star className="w-3.5 h-3.5 fill-current text-gray-300 shrink-0" aria-hidden="true" />
                  <span>{formattedRating}</span>
                </span>
                <span className="text-neutral-600 font-bold select-none">·</span>
              </>
            )}
            {item.year && <span>{item.year}</span>}
            <span className="text-neutral-600 font-bold select-none">·</span>
            <span>{item.type === "tv" ? "Show" : "Movie"}</span>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        title={item.title}
        youtubeId={item.trailerYoutubeId}
      />
    </>
  );
}

