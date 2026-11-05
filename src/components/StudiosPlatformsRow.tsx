"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Platform {
  name: string;
  logo: string;
  color: string;
  url?: string;
}

const PLATFORMS: Platform[] = [
  {
    name: "Netflix",
    logo: "NETFLIX",
    color: "from-red-900/80 to-red-950/90",
    url: "https://netflix.com",
  },
  {
    name: "Prime Video",
    logo: "prime video",
    color: "from-blue-900/80 to-blue-950/90",
    url: "https://primevideo.com",
  },
  {
    name: "AMC+",
    logo: "AMC+",
    color: "from-green-900/60 to-green-950/80",
    url: "#",
  },
  {
    name: "Apple TV+",
    logo: "tv+",
    color: "from-neutral-800/80 to-neutral-900/90",
    url: "#",
  },
  {
    name: "Crunchyroll",
    logo: "crunchyroll",
    color: "from-orange-900/70 to-orange-950/90",
    url: "#",
  },
  {
    name: "Disney+",
    logo: "Disney+",
    color: "from-blue-800/80 to-indigo-950/90",
    url: "#",
  },
  {
    name: "Hulu",
    logo: "hulu",
    color: "from-green-700/80 to-green-900/90",
    url: "#",
  },
  {
    name: "HBO",
    logo: "HBO",
    color: "from-purple-900/60 to-purple-950/90",
    url: "#",
  },
  {
    name: "MGM+",
    logo: "MGM+",
    color: "from-yellow-900/60 to-yellow-950/80",
    url: "#",
  },
  {
    name: "Paramount+",
    logo: "Paramount+",
    color: "from-blue-800/60 to-blue-950/80",
    url: "#",
  },
  {
    name: "Peacock",
    logo: "Peacock",
    color: "from-yellow-700/50 to-green-900/60",
    url: "#",
  },
];

export default function StudiosPlatformsRow() {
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
        Studios & Platforms
      </h2>

      <div className="group relative">
        <button
          type="button"
          aria-label="Scroll studios and platforms left"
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
          {PLATFORMS.map((platform) => (
            <Link
              key={platform.name}
              href={`/search?q=${encodeURIComponent(platform.name)}`}
              aria-label={`Explore ${platform.name}`}
              className={cn(
                "relative flex-shrink-0 w-[120px] md:w-[150px] h-[56px] md:h-[68px] rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-white/5 border border-white/10 hover:border-white/25 focus-visible:ring-2 focus-visible:ring-white focus:outline-none",
                "flex items-center justify-center",
                "bg-gradient-to-br",
                platform.color
              )}
            >
              <span className="text-white font-bold text-sm md:text-base tracking-wider select-none drop-shadow-lg">
                {platform.logo}
              </span>
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-label="Scroll studios and platforms right"
          className="absolute top-0 bottom-0 right-0 z-40 w-10 cursor-pointer opacity-0 transition-opacity duration-300 hover:bg-black/60 group-hover:opacity-100 flex items-center justify-center focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
          onClick={() => handleClick("right")}
        >
          <ChevronRight className="w-6 h-6 text-white" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
