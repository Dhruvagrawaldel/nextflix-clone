"use client";

import { useMemo } from "react";
import SectionRow from "./SectionRow";
import { MediaCardItem } from "./MediaCard";
import { MovieCardData } from "./MovieCard";

export interface MovieRowProps {
  title: string;
  href?: string;
  movies: MovieCardData[];
  isLoading?: boolean;
  className?: string;
}

export default function MovieRow({
  title,
  href,
  movies,
  isLoading = false,
  className,
}: MovieRowProps) {
  const items: MediaCardItem[] = useMemo(() => {
    return movies.map((m) => {
      // Parse numeric rating if present (e.g. "94%" -> 9.4, or 8.5)
      let parsedRating: number | string | undefined = undefined;
      if (m.match) {
        const num = parseFloat(m.match.replace("%", ""));
        if (!isNaN(num)) {
          parsedRating = (num / 10).toFixed(1);
        }
      }

      return {
        id: m.id,
        tmdbId: m.tmdbId,
        title: m.title,
        backdropUrl: m.bannerUrl || m.posterUrl,
        posterUrl: m.posterUrl,
        rating: parsedRating,
        year: m.year,
        type: m.type || "movie",
        description: m.description,
        genres: m.genres,
        director: m.director,
      };
    });
  }, [movies]);

  return (
    <SectionRow
      title={title}
      href={href}
      items={items}
      isLoading={isLoading}
      className={className}
    />
  );
}
