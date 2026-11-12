"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import tmdbLoader from "@/lib/tmdbLoader";
import { cn } from "@/lib/utils";

interface GenreCardData {
  name: string;
  image: string;
  gradient: string;
}

const GENRE_DATA: GenreCardData[] = [
  {
    name: "Comedy",
    image: "https://image.tmdb.org/t/p/w300/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
    gradient: "from-yellow-600/80 to-orange-900/90",
  },
  {
    name: "Action",
    image: "https://image.tmdb.org/t/p/w300/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    gradient: "from-red-700/80 to-red-950/90",
  },
  {
    name: "Drama",
    image: "https://image.tmdb.org/t/p/w300/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    gradient: "from-indigo-700/80 to-indigo-950/90",
  },
  {
    name: "Horror",
    image: "https://image.tmdb.org/t/p/w300/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    gradient: "from-emerald-900/80 to-emerald-950/90",
  },
  {
    name: "Romance",
    image: "https://image.tmdb.org/t/p/w300/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    gradient: "from-pink-700/80 to-rose-950/90",
  },
  {
    name: "Adventure",
    image: "https://image.tmdb.org/t/p/w300/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    gradient: "from-teal-700/80 to-teal-950/90",
  },
  {
    name: "Sci-Fi",
    image: "https://image.tmdb.org/t/p/w300/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    gradient: "from-cyan-700/80 to-cyan-950/90",
  },
  {
    name: "Thriller",
    image: "https://image.tmdb.org/t/p/w300/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    gradient: "from-gray-700/80 to-gray-950/90",
  },
  {
    name: "Animation",
    image: "https://image.tmdb.org/t/p/w300/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg",
    gradient: "from-violet-600/80 to-purple-950/90",
  },
  {
    name: "Crime",
    image: "https://image.tmdb.org/t/p/w300/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg",
    gradient: "from-amber-800/80 to-amber-950/90",
  },
  {
    name: "Fantasy",
    image: "https://image.tmdb.org/t/p/w300/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",
    gradient: "from-fuchsia-700/80 to-fuchsia-950/90",
  },
  {
    name: "Mystery",
    image: "https://image.tmdb.org/t/p/w300/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
    gradient: "from-slate-700/80 to-slate-950/90",
  },
];

export default function PopularGenresRow() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [isMoved, setIsMoved] = useState(false);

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
        Popular Genres
      </h2>

      <div className="group relative">
        <button
          type="button"
          aria-label="Scroll popular genres left"
          className={cn(
            "absolute top-0 bottom-0 left-0 z-40 w-10 cursor-pointer opacity-0 transition-opacity duration-300 hover:bg-black/60 group-hover:opacity-100 flex items-center justify-center focus-visible:ring-2 focus-visible:ring-white focus:outline-none",
            !isMoved && "hidden"
          )}
          onClick={() => handleClick("left")}
        >
          <ChevronLeft className="w-6 h-6 text-white" aria-hidden="true" />
        </button>

        <div
          ref={rowRef}
          className="flex items-center gap-3 md:gap-4 overflow-x-auto scrollbar-hide px-4 md:px-12 pb-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {GENRE_DATA.map((genre) => (
            <Link
              key={genre.name}
              href={`/search?genre=${encodeURIComponent(genre.name)}`}
              aria-label={`Explore ${genre.name} genre`}
              className="relative flex-shrink-0 w-[110px] md:w-[140px] h-[140px] md:h-[170px] rounded-2xl overflow-hidden cursor-pointer group/genre transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-white/5 focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
            >
              {/* Background image */}
              <Image
                src={genre.image}
                alt={genre.name}
                fill
                loader={genre.image.includes("image.tmdb.org") || genre.image.startsWith("/") ? tmdbLoader : undefined}
                unoptimized={!genre.image.includes("image.tmdb.org") && !genre.image.startsWith("/")}
                sizes="(max-width: 768px) 110px, 140px"
                quality={75}
                className="object-cover transition-transform duration-500 group-hover/genre:scale-110"
              />

              {/* Gradient overlay */}
              <div className={cn(
                "absolute inset-0 bg-gradient-to-t opacity-80 group-hover/genre:opacity-60 transition-opacity",
                genre.gradient
              )} />

              {/* Label */}
              <div className="absolute inset-0 flex items-end justify-center pb-3">
                <span className="text-white text-xs md:text-sm font-bold tracking-wide drop-shadow-lg">
                  {genre.name}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-label="Scroll popular genres right"
          className="absolute top-0 bottom-0 right-0 z-40 w-10 cursor-pointer opacity-0 transition-opacity duration-300 hover:bg-black/60 group-hover:opacity-100 flex items-center justify-center focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
          onClick={() => handleClick("right")}
        >
          <ChevronRight className="w-6 h-6 text-white" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
