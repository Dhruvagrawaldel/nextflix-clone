"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import tmdbLoader from "@/lib/tmdbLoader";
import { Star, Film } from "lucide-react";
import { cn } from "@/lib/utils";
import Badge, { BadgeType } from "./Badge";

export interface MediaCardItem {
  id: string;
  tmdbId?: string | number;
  title: string;
  backdropUrl?: string;
  posterUrl?: string;
  bannerUrl?: string;
  rating?: string | number;
  year?: number | string;
  type?: "movie" | "tv";
  episodeCode?: string; // e.g. "S13.E13"
  airDate?: string; // e.g. "Oct 29"
  badge?: BadgeType;
  showWatchNow?: boolean;
  href?: string;
  description?: string;
  genres?: string[];
  director?: string;
}

export interface MediaCardProps {
  item: MediaCardItem;
  className?: string;
}

export default function MediaCard({ item, className }: MediaCardProps) {
  const [imgError, setImgError] = useState(false);

  const imageSrc =
    !imgError && (item.backdropUrl || item.bannerUrl || item.posterUrl);

  const formattedRating =
    item.rating !== undefined && item.rating !== null && item.rating !== ""
      ? typeof item.rating === "number"
        ? item.rating.toFixed(1)
        : item.rating.toString().replace("%", "")
      : null;

  const targetHref =
    item.href ||
    `/movie/${item.id}?type=${item.type || "movie"}&title=${encodeURIComponent(
      item.title
    )}${item.tmdbId ? `&tmdb=${encodeURIComponent(item.tmdbId)}` : ""}${
      item.posterUrl ? `&poster=${encodeURIComponent(item.posterUrl)}` : ""
    }${
      item.backdropUrl || item.bannerUrl
        ? `&banner=${encodeURIComponent(item.backdropUrl || item.bannerUrl || "")}`
        : ""
    }${item.year ? `&year=${item.year}` : ""}${
      item.description ? `&overview=${encodeURIComponent(item.description)}` : ""
    }`;

  const isEpisodeFormat = Boolean(item.episodeCode);

  return (
    <Link
      href={targetHref}
      aria-label={item.title}
      className={cn(
        "group block flex-shrink-0 w-[75vw] sm:w-[340px] md:w-[400px] snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-[16px]",
        className
      )}
    >
      {/* 16:9 Backdrop Image Container */}
      <div
        className={cn(
          "relative aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-neutral-900",
          "border border-white/10 group-hover:border-white/30",
          "transition-all duration-200 ease-out",
          "group-hover:scale-[1.03]"
        )}
      >
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={item.title}
            fill
            loader={imageSrc.includes("image.tmdb.org") || imageSrc.startsWith("/") ? tmdbLoader : undefined}
            unoptimized={!imageSrc.includes("image.tmdb.org") && !imageSrc.startsWith("/")}
            sizes="(max-width: 640px) 75vw, (max-width: 1024px) 340px, 400px"
            loading="lazy"
            quality={75}
            onError={() => setImgError(true)}
            className="object-cover transition-opacity duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-neutral-800 to-neutral-950">
            <Film className="w-10 h-10 text-neutral-500 mb-2" />
            <span className="text-white text-sm font-semibold line-clamp-2">
              {item.title}
            </span>
          </div>
        )}

        {/* Subtle bottom gradient to ensure badges stand out clearly */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

        {/* Bottom-left overlay badges */}
        {item.badge && item.badge !== "none" && (
          <div className="absolute bottom-3 left-3 z-10">
            <Badge type={item.badge} showWatchNow={item.showWatchNow} />
          </div>
        )}
      </div>

      {/* Meta details below image (~10px gap) */}
      <div className="mt-[10px] space-y-1">
        {/* Line 1: Title, semi-bold, ~16px, truncate, hover red */}
        <h3 className="text-[16px] font-semibold text-white truncate transition-colors duration-200 group-hover:text-[#e50914] leading-tight">
          {item.title}
        </h3>

        {/* Line 2: Small gray text (~13px) */}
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

          {isEpisodeFormat ? (
            <>
              {item.episodeCode && <span>{item.episodeCode}</span>}
              {item.airDate && (
                <>
                  <span className="text-neutral-600 font-bold select-none">·</span>
                  <span>{item.airDate}</span>
                </>
              )}
            </>
          ) : (
            <>
              {item.year && <span>{item.year}</span>}
              {item.type && (
                <>
                  <span className="text-neutral-600 font-bold select-none">·</span>
                  <span>{item.type === "tv" ? "Show" : "Movie"}</span>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </Link>
  );
}

