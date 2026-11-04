import Hero from "@/components/Hero";
import MovieRow from "@/components/MovieRow";
import SectionRow from "@/components/SectionRow";
import Top10Row from "@/components/Top10Row";
import PlatformRow from "@/components/PlatformRow";
import ScrollTopButton from "@/components/ScrollTopButton";
import ContinueWatchingRow from "@/components/ContinueWatchingRow";
import PopularGenresRow from "@/components/PopularGenresRow";
import { MOVIES_DATABASE } from "@/data/movies";
import { CURRENT_UPCOMING_TV_SHOWS, TRENDING_THIS_WEEK } from "@/data/featuredRows";
import { TOP_10_ITEMS } from "@/data/top10Data";

export default function Home() {
  const featuredMovie = MOVIES_DATABASE[0]; // Interstellar

  // Continue Watching — pick a mix of movies and TV shows
  const continueWatching = [
    MOVIES_DATABASE[0],  // Interstellar
    MOVIES_DATABASE[3],  // Oppenheimer
    MOVIES_DATABASE[5],  // Avengers: Endgame
    MOVIES_DATABASE[7],  // Titanic
    MOVIES_DATABASE[14], // Spider-Man: No Way Home
    MOVIES_DATABASE[10], // John Wick 4
    MOVIES_DATABASE[6],  // Dune: Part Two
  ].map((m, i) => ({
    ...m,
    progress: [35, 62, 80, 15, 48, 90, 55][i],
  }));

  // Trending Now
  const trending = MOVIES_DATABASE.slice(0, 16);

  // Indian & Bollywood Blockbusters
  const indianBlockbusters = MOVIES_DATABASE.filter((m) =>
    ["baththa", "jawan", "rrr", "animal", "kgf-chapter-2", "3-idiots", "dangal", "baahubali-2", "mirzapur", "sacred-games", "panchayat", "farzi"].includes(m.id)
  );

  // Top Web Series
  const webSeries = MOVIES_DATABASE.filter((m) => m.type === "tv");

  // Cinema Legends & Top Rated
  const cinemaLegends = MOVIES_DATABASE.filter((m) =>
    ["the-godfather", "the-shawshank-redemption", "the-dark-knight", "pulp-fiction", "fight-club", "the-matrix", "gladiator", "interstellar", "inception", "parasite"].includes(m.id)
  );

  // Action & Thrillers
  const actionThrillers = MOVIES_DATABASE.filter(
    (m) => m.genres.includes("Action") || m.genres.includes("Thriller") || m.genres.includes("Crime")
  ).slice(0, 16);

  // Sci-Fi, Fantasy & Anime
  const sciFiAnime = MOVIES_DATABASE.filter(
    (m) => m.genres.includes("Sci-Fi") || m.genres.includes("Animation") || m.genres.includes("Fantasy")
  ).slice(0, 16);

  return (
    <div className="pb-24 bg-[#0f0f10] min-h-screen text-foreground">
      <Hero movie={featuredMovie} />

      {/* Main Content Container with ~30px side padding and ~48px row gap */}
      <div className="relative z-30 flex flex-col gap-[48px] px-4 sm:px-[30px] mt-4 md:mt-6">
        {/* SECTION 1: TOP 10 on NextFlix */}
        <Top10Row
          brandName="NextFlix"
          items={TOP_10_ITEMS}
        />

        {/* SECTION 2: Only on {Platform} with platform switcher */}
        <PlatformRow
          initialPlatform="netflix"
        />

        {/* Row: Current & upcoming TV shows (linked section with '>' chevron) */}
        <SectionRow
          title="Current & upcoming TV shows"
          href="/tv"
          items={CURRENT_UPCOMING_TV_SHOWS}
        />

        {/* Row: Trending This Week (plain section, no chevron) */}
        <SectionRow
          title="Trending This Week"
          items={TRENDING_THIS_WEEK}
        />

        {/* Continue Watching Movies */}
        <ContinueWatchingRow
          title="Continue Watching Movies"
          items={continueWatching}
        />

        {/* Indian & Bollywood Hits */}
        {indianBlockbusters.length > 0 && (
          <MovieRow
            title="🇮🇳 Blockbuster Indian Movies & Series"
            href="/movies"
            movies={indianBlockbusters}
          />
        )}

        {/* Acclaimed Global Web Series */}
        <MovieRow
          title="📺 Acclaimed Global Web Series"
          href="/tv"
          movies={webSeries}
        />

        {/* Popular Genres */}
        <PopularGenresRow />

        {/* Trending Worldwide */}
        <MovieRow
          title="🔥 Trending Worldwide"
          href="/trending"
          movies={trending}
        />

        {/* Top Rated Blockbusters */}
        <MovieRow
          title="⭐ All-Time Legendary Cinema"
          href="/movies"
          movies={cinemaLegends}
        />

        {/* Action & Thrillers */}
        <MovieRow
          title="💥 Action & Crime Thrillers"
          href="/movies"
          movies={actionThrillers}
        />

        {/* Sci-Fi & Anime */}
        <MovieRow
          title="🌌 Sci-Fi, Fantasy & Anime"
          href="/anime"
          movies={sciFiAnime}
        />
      </div>

      {/* Floating Scroll To Top Button */}
      <ScrollTopButton />
    </div>
  );
}
