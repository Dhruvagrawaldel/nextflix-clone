import Hero from "@/components/Hero";
import BelowFoldRows from "@/components/BelowFoldRows";
import { MOVIES_DATABASE } from "@/data/movies";
import { CURRENT_UPCOMING_TV_SHOWS, TRENDING_THIS_WEEK } from "@/data/featuredRows";
import { TOP_10_ITEMS } from "@/data/top10Data";
import { ARTICLES } from "@/data/articles";
import Link from "next/link";

export default function Home() {
  const featuredMovie = MOVIES_DATABASE[0];

  const continueWatching = [
    MOVIES_DATABASE[0],
    MOVIES_DATABASE[3],
    MOVIES_DATABASE[5],
    MOVIES_DATABASE[7],
    MOVIES_DATABASE[14],
    MOVIES_DATABASE[10],
    MOVIES_DATABASE[6],
  ].map((m, i) => ({ ...m, progress: [35, 62, 80, 15, 48, 90, 55][i] }));

  const trending = MOVIES_DATABASE.slice(0, 16);

  const indianBlockbusters = MOVIES_DATABASE.filter((m) =>
    ["ramayana-part-1","baththa","jawan","rrr","animal","kgf-chapter-2","3-idiots","dangal","baahubali-2","mirzapur","sacred-games","panchayat","farzi"].includes(m.id)
  );

  const webSeries = MOVIES_DATABASE.filter((m) => m.type === "tv");

  const cinemaLegends = MOVIES_DATABASE.filter((m) =>
    ["the-godfather","the-shawshank-redemption","the-dark-knight","pulp-fiction","fight-club","the-matrix","gladiator","interstellar","inception","parasite","the-social-network"].includes(m.id)
  );

  const actionThrillers = MOVIES_DATABASE.filter(
    (m) => m.genres.includes("Action") || m.genres.includes("Thriller") || m.genres.includes("Crime")
  ).slice(0, 16);

  const sciFiAnime = MOVIES_DATABASE.filter(
    (m) => m.genres.includes("Sci-Fi") || m.genres.includes("Animation") || m.genres.includes("Fantasy")
  ).slice(0, 16);

  const asianDramas = MOVIES_DATABASE.filter(
    (m) =>
      m.genres.includes("Asian Drama") ||
      [
        "queen-of-tears",
        "the-glory",
        "vincenzo",
        "business-proposal",
        "lovely-runner",
        "moving",
        "hotel-del-luna",
        "descendants-of-the-sun",
        "sweet-home",
        "marry-my-husband",
        "twenty-five-twenty-one",
        "crash-landing-on-you",
        "all-of-us-are-dead",
        "alice-in-borderland",
        "squid-game",
      ].includes(m.id)
  );

  return (
    <div className="pb-24 bg-[#0f0f10] min-h-screen text-foreground">
      {/* Hero SSR'd — LCP image has priority, trailer deferred to client */}
      <Hero movie={featuredMovie} />

      {/* Below-fold rows lazy loaded on the client */}
      <BelowFoldRows
        top10Items={TOP_10_ITEMS}
        currentTvShows={CURRENT_UPCOMING_TV_SHOWS}
        trendingThisWeek={TRENDING_THIS_WEEK}
        continueWatching={continueWatching}
        indianBlockbusters={indianBlockbusters}
        webSeries={webSeries}
        trending={trending}
        cinemaLegends={cinemaLegends}
        actionThrillers={actionThrillers}
        sciFiAnime={sciFiAnime}
        asianDramas={asianDramas}
      />

      {/* Latest articles — internal linking to editorial pages */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12 md:px-10">
        <h2 className="text-2xl font-bold text-white">Latest Reviews Aur OTT Updates</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {ARTICLES.slice(0, 4).map((a) => (
            <article key={`${a.section}/${a.slug}`} className="rounded-xl border border-white/10 bg-neutral-900/60 p-5">
              <h3 className="text-lg font-bold text-white">
                <Link href={`/${a.section}/${a.slug}`} className="hover:underline">
                  {a.h1}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-gray-400">{a.metaDescription}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}