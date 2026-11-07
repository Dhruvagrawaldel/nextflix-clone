"use client";

import dynamic from "next/dynamic";
import type { MovieItem } from "@/data/movies";
import type { MediaCardItem } from "@/components/MediaCard";
import type { Top10Item } from "@/components/Top10Row";

// ── All heavy below-fold rows lazy loaded (client-side only) ──────
const SectionRow = dynamic(() => import("@/components/SectionRow"), { ssr: false });
const Top10Row = dynamic(() => import("@/components/Top10Row"), { ssr: false });
const PlatformRow = dynamic(() => import("@/components/PlatformRow"), { ssr: false });
const MovieRow = dynamic(() => import("@/components/MovieRow"), { ssr: false });
const ContinueWatchingRow = dynamic(() => import("@/components/ContinueWatchingRow"), { ssr: false });
const PopularGenresRow = dynamic(() => import("@/components/PopularGenresRow"), { ssr: false });
const ScrollTopButton = dynamic(() => import("@/components/ScrollTopButton"), { ssr: false });

interface BelowFoldRowsProps {
  top10Items: Top10Item[];
  currentTvShows: MediaCardItem[];
  trendingThisWeek: MediaCardItem[];
  continueWatching: (MovieItem & { progress: number })[];
  indianBlockbusters: MovieItem[];
  webSeries: MovieItem[];
  trending: MovieItem[];
  cinemaLegends: MovieItem[];
  actionThrillers: MovieItem[];
  sciFiAnime: MovieItem[];
  asianDramas?: MovieItem[];
}

export default function BelowFoldRows({
  top10Items,
  currentTvShows,
  trendingThisWeek,
  continueWatching,
  indianBlockbusters,
  webSeries,
  trending,
  cinemaLegends,
  actionThrillers,
  sciFiAnime,
  asianDramas = [],
}: BelowFoldRowsProps) {
  return (
    <div className="relative z-30 flex flex-col gap-[48px] px-4 sm:px-[30px] mt-4 md:mt-6">
      <Top10Row brandName="NextFlix" items={top10Items} />

      <PlatformRow initialPlatform="netflix" />

      <SectionRow
        title="Current & upcoming TV shows"
        href="/tv"
        items={currentTvShows}
      />

      <SectionRow
        title="Trending This Week"
        items={trendingThisWeek}
      />

      <ContinueWatchingRow
        title="Continue Watching Movies"
        items={continueWatching}
      />

      {indianBlockbusters.length > 0 && (
        <MovieRow
          title="🇮🇳 Blockbuster Indian Movies & Series"
          href="/movies"
          movies={indianBlockbusters}
        />
      )}

      <MovieRow
        title="📺 Acclaimed Global Web Series"
        href="/tv"
        movies={webSeries}
      />

      {asianDramas && asianDramas.length > 0 && (
        <MovieRow
          title="🌸 Trending Asian & K-Dramas"
          href="/asian-drama"
          movies={asianDramas}
        />
      )}

      <PopularGenresRow />

      <MovieRow
        title="🔥 Trending Worldwide"
        href="/trending"
        movies={trending}
      />

      <MovieRow
        title="⭐ All-Time Legendary Cinema"
        href="/movies"
        movies={cinemaLegends}
      />

      <MovieRow
        title="💥 Action & Crime Thrillers"
        href="/movies"
        movies={actionThrillers}
      />

      <MovieRow
        title="🌌 Sci-Fi, Fantasy & Anime"
        href="/anime"
        movies={sciFiAnime}
      />

      <ScrollTopButton />
    </div>
  );
}

