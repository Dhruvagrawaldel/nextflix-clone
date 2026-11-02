"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MovieCard, { MovieCardData } from "./MovieCard";
import { cn } from "@/lib/utils";

interface MovieRowProps {
  title: string;
  movies: MovieCardData[];
}

export default function MovieRow({ title, movies }: MovieRowProps) {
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
      <h2 className="text-white text-base md:text-xl font-semibold mb-3 px-4 md:px-12 transition-colors hover:text-gray-300 cursor-pointer w-max">
        {title}
      </h2>

      <div className="group relative">
        {/* Left Arrow */}
        <div
          className={cn(
            "absolute top-0 bottom-0 left-0 z-40 w-10 cursor-pointer opacity-0 transition-opacity duration-300 hover:bg-black/60 group-hover:opacity-100 flex items-center justify-center",
            !isMoved && "hidden"
          )}
          onClick={() => handleClick("left")}
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </div>

        {/* Scrollable Container */}
        <div
          ref={rowRef}
          className="flex items-center gap-1.5 md:gap-2 overflow-x-auto scrollbar-hide px-4 md:px-12 pb-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {movies.map((movie, index) => (
            <MovieCard key={`${movie.id}-${index}`} movie={movie} />
          ))}
        </div>

        {/* Right Arrow */}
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
