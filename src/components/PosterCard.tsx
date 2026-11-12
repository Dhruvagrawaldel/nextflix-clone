"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import tmdbLoader from "@/lib/tmdbLoader";
import { Star, Film } from "lucide-react";
import { cn } from "@/lib/utils";
import RankBadge from "./RankBadge";

export interface PosterItem {
  id: string;
  tmdbId?: string | number;
  title: string;
  posterUrl?: string;
  backdropUrl?: string;
  rating?: string | number;
  year?: number | string;
  type?: "movie" | "tv";
  description?: string;
}

export interface PosterCardProps {
  item: PosterItem;
  rank: number;
  className?: string;
}

export default function PosterCard({ item, rank, className }: PosterCardProps) {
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
    <Link
      href={targetHref}
      aria-label={item.title}
      className={cn(
        "group block flex-shrink-0 w-[220px] md:w-[250px] snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-2xl",
        className
      )}
    >
      {/* 250x375 Poster Container */}
      <div
        className={cn(
          "relative w-full h-[375px] rounded-2xl overflow-hidden bg-neutral-900",
          "border border-white/10 group-hover:border-white/30",
          "transition-all duration-200 ease-out",
          "group-hover:scale-[1.03]"
        )}
      >
        {/* Top-Left Rank Badge */}
        <RankBadge rank={rank} />

        {/* Poster Image */}
        {!imgError && item.posterUrl ? (
          <Image
            src={item.posterUrl}
            alt={item.title}
            fill
            loader={item.posterUrl.includes("image.tmdb.org") || item.posterUrl.startsWith("/") ? tmdbLoader : undefined}
            unoptimized={!item.posterUrl.includes("image.tmdb.org") && !item.posterUrl.startsWith("/")}
            sizes="(max-width: 640px) 220px, 250px"
            loading="lazy"
            quality={75}
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-black flex flex-col items-center justify-center p-4 text-center">
            <Film className="w-12 h-12 text-neutral-600 mb-2" />
            <span className="text-white text-xs font-bold line-clamp-3">
              {item.title}
            </span>
          </div>
        )}

        {/* Subtle bottom shadow */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
      </div>

      {/* Meta details below card */}
      <div className="mt-2.5 space-y-1">
        <h3 className="text-[16px] font-semibold text-white truncate transition-colors duration-200 group-hover:text-[#e50914] leading-tight">
          {item.title}
        </h3>

        <div className="text-[13px] text-[#9ca3af] flex items-center gap-1.5 leading-normal truncate">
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
    </Link>
  );
}
