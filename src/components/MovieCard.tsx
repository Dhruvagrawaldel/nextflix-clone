"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Play, Plus, Info, Film } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import tmdbLoader from "@/lib/tmdbLoader";
import { cn } from "@/lib/utils";
import MoviePlayerModal from "./MoviePlayerModal";

export interface MovieCardData {
  id: string;
  tmdbId?: string | number;
  title: string;
  posterUrl: string;
  bannerUrl?: string;
  description?: string;
  match?: string;
  duration?: string;
  genres?: string[];
  type?: "movie" | "tv";
  director?: string;
  year?: number;
}

interface MovieCardProps {
  movie: MovieCardData;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [movie.posterUrl]);

  const effectiveTmdbId = movie.tmdbId || movie.id;

  const cardHref = `/movie/${movie.id}?type=${movie.type || "movie"}&title=${encodeURIComponent(
    movie.title
  )}${effectiveTmdbId ? `&tmdb=${encodeURIComponent(effectiveTmdbId)}` : ""}${
    movie.posterUrl ? `&poster=${encodeURIComponent(movie.posterUrl)}` : ""
  }${
    movie.bannerUrl ? `&banner=${encodeURIComponent(movie.bannerUrl)}` : ""
  }${movie.year ? `&year=${movie.year}` : ""}${
    movie.description ? `&overview=${encodeURIComponent(movie.description)}` : ""
  }`;

  return (
    <>
      <div
        className="relative flex-shrink-0 w-[125px] sm:w-[145px] md:w-[170px] max-w-full rounded-lg overflow-hidden cursor-pointer group bg-neutral-900 border border-white/5 hover:border-white/20 transition-all duration-300 hover:scale-105 hover:z-20 shadow-md"
        style={{ aspectRatio: "2/3" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => router.push(cardHref)}
      >
        {!imgError && movie.posterUrl ? (
          <Image
            src={movie.posterUrl}
            alt={movie.title}
            fill
            loader={movie.posterUrl.includes("image.tmdb.org") || movie.posterUrl.startsWith("/") ? tmdbLoader : undefined}
            unoptimized={!movie.posterUrl.includes("image.tmdb.org") && !movie.posterUrl.startsWith("/")}
            sizes="(max-width: 640px) 120px, 160px"
            loading="lazy"
            quality={75}
            onError={() => setImgError(true)}
            className={cn(
              "object-cover rounded-lg transition-all duration-300",
              isHovered ? "brightness-50 scale-105" : "scale-100"
            )}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 via-neutral-900 to-black flex flex-col items-center justify-center p-3 text-center border border-white/10">
            <Film className="w-8 h-8 text-neutral-500 mb-2" />
            <span className="text-white text-xs font-bold line-clamp-3 leading-tight">{movie.title}</span>
            <span className="text-neutral-400 text-[10px] mt-1 font-mono uppercase">{movie.type === "tv" ? "TV Series" : "Movie"}</span>
          </div>
        )}

        {/* Hover overlay */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-end p-2.5 transition-opacity duration-200 z-10",
            isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
        >
          {/* Action buttons */}
          <div className="flex items-center gap-1.5 mb-2">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsPlayerOpen(true);
              }}
              aria-label={`Watch ${movie.title}`}
              className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
            >
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              aria-label={`Add ${movie.title} to Watchlist`}
              className="w-7 h-7 rounded-full bg-neutral-800/80 border border-neutral-500 text-white flex items-center justify-center hover:border-white transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <Link
              href={cardHref}
              aria-label={`More info about ${movie.title}`}
              className="w-7 h-7 rounded-full bg-neutral-800/80 border border-neutral-500 text-white flex items-center justify-center hover:border-white transition-colors ml-auto focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
            >
              <Info className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Title */}
          <Link href={cardHref}>
            <h3 className="text-white text-[11px] md:text-xs font-semibold truncate leading-tight">
              {movie.title}
            </h3>
            {movie.genres && movie.genres.length > 0 && (
              <p className="text-neutral-400 text-[9px] md:text-[10px] truncate mt-0.5">
                {movie.genres.slice(0, 2).join(" · ")}
              </p>
            )}
          </Link>
        </div>
      </div>

      {/* Player Modal */}
      <MoviePlayerModal
        movieId={movie.id}
        tmdbId={effectiveTmdbId}
        title={movie.title}
        type={movie.type || "movie"}
        isOpen={isPlayerOpen}
        onOpenChange={setIsPlayerOpen}
        showButton={false}
      />
    </>
  );
}
