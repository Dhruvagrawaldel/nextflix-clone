import Image from "next/image";
import tmdbLoader from "@/lib/tmdbLoader";
import { Plus, ThumbsUp, Calendar, Clock, Star, Play } from "lucide-react";
import MovieRow from "@/components/MovieRow";
import MoviePlayerModal from "@/components/MoviePlayerModal";
import SeriesEpisodesSection from "@/components/SeriesEpisodesSection";
import WatchNowScrollButton from "@/components/WatchNowScrollButton";
import { getMovieById, MOVIES_DATABASE } from "@/data/movies";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const movie = MOVIES_DATABASE.find(
    (m) => m.id.toLowerCase() === id.toLowerCase()
  );
  if (!movie) {
    // Search-param / unknown titles are not indexable catalog pages.
    return { title: "Title", robots: { index: false, follow: true } };
  }
  const kind = movie.type === "tv" ? "Web Series" : "Movie";
  const title = `${movie.title} (${movie.year}) ${kind} — Cast, Storyline Aur OTT Info`;
  const description = movie.description.slice(0, 155);
  const url = `${SITE_URL}/movie/${movie.id}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: movie.type === "tv" ? "video.tv_show" : "video.movie",
      images: movie.posterUrl ? [{ url: movie.posterUrl }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function MovieDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{
    type?: string;
    title?: string;
    poster?: string;
    banner?: string;
    year?: string;
    rating?: string;
    overview?: string;
    tmdb?: string;
  }>;
}) {
  const { id } = await params;
  const sp = searchParams ? await searchParams : {};

  const movie = getMovieById(id, {
    title: sp.title,
    tmdbId: sp.tmdb,
    type: sp.type === "tv" ? "tv" : sp.type === "movie" ? "movie" : undefined,
    posterUrl: sp.poster,
    bannerUrl: sp.banner || sp.poster,
    description: sp.overview,
    year: sp.year ? parseInt(sp.year, 10) : undefined,
    rating: sp.rating,
  });

  const similarMovies = MOVIES_DATABASE.filter((m) => m.id !== movie.id)
    .map((m) => ({
      movie: m,
      score: m.genres.filter((g) => movie.genres.includes(g)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((entry) => entry.movie);

  const isTvSeries = movie.type === "tv";

  return (
    <div className="min-h-screen bg-background pb-20 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": movie.type === "tv" ? "TVSeries" : "Movie",
            name: movie.title,
            description: movie.description,
            image: movie.posterUrl,
            url: `${SITE_URL}/movie/${movie.id}`,
            genre: movie.genres,
            ...(movie.director
              ? { director: { "@type": "Person", name: movie.director } }
              : {}),
            ...(movie.cast?.length
              ? {
                  actor: movie.cast.map((name) => ({
                    "@type": "Person",
                    name,
                  })),
                }
              : {}),
          }).replace(/</g, "\\u003c"),
        }}
      />
      {/* Banner Section */}
      <div className="relative w-full h-[60vh] md:h-[75vh] overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent z-10" />
        <Image
          src={movie.bannerUrl || movie.posterUrl}
          alt={movie.title}
          fill
          priority
          loader={(movie.bannerUrl || movie.posterUrl).includes("image.tmdb.org") || (movie.bannerUrl || movie.posterUrl).startsWith("/") ? tmdbLoader : undefined}
          unoptimized={!(movie.bannerUrl || movie.posterUrl).includes("image.tmdb.org") && !(movie.bannerUrl || movie.posterUrl).startsWith("/")}
          sizes="100vw"
          quality={75}
          className="object-cover"
        />

        <div className="absolute bottom-0 left-0 z-20 px-4 md:px-10 pb-8 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-semibold mb-3">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            {isTvSeries ? "📺 TV Web Series — Select an episode to stream" : "🎬 Full Movie — Screenscape Stream Ready"}
          </div>

          <h1 className="text-3xl md:text-6xl font-extrabold text-white mb-3 text-shadow tracking-tight">
            {movie.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs md:text-sm text-gray-300 mb-6 font-medium">
            <span className="text-green-400 font-bold flex items-center gap-1">
              <Star className="w-4 h-4 fill-green-400 text-green-400" />
              {movie.rating} Match
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              {movie.year}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              {movie.duration}
            </span>
            <span className="border border-gray-600 px-1.5 py-0.5 rounded text-[11px] text-gray-300 font-mono">
              TMDB #{movie.tmdbId}
            </span>
          </div>

          <div className="flex items-center gap-3 md:gap-4 mb-2">
            {isTvSeries ? (
              /* For TV series: scroll to episodes section — no player auto-launch */
              <WatchNowScrollButton targetId="episodes-section" />
            ) : (
              /* For movies: open player modal on click */
              <MoviePlayerModal
                movieId={movie.id}
                tmdbId={movie.tmdbId}
                type="movie"
                title={movie.title}
                buttonText="Watch Now"
                buttonClassName="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-lg shadow-xl shadow-red-600/40 hover:scale-105 active:scale-95 transition-all font-bold cursor-pointer"
              />
            )}
            <button
              type="button"
              aria-label={`Add ${movie.title} to Watchlist`}
              className="w-11 h-11 rounded-full bg-neutral-800/80 border border-neutral-600 text-white flex items-center justify-center hover:border-white transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
            >
              <Plus className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={`Like ${movie.title}`}
              className="w-11 h-11 rounded-full bg-neutral-800/80 border border-neutral-600 text-white flex items-center justify-center hover:border-white transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
            >
              <ThumbsUp className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="w-full px-4 md:px-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-8 z-0">
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-white">Storyline</h2>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            {movie.description}
          </p>
        </div>

        <div className="space-y-3.5 text-sm bg-neutral-900/60 p-5 rounded-xl border border-white/5 h-fit">
          {movie.cast && movie.cast.length > 0 && (
            <div>
              <span className="text-gray-400 font-medium">Cast: </span>
              <span className="text-gray-200">{movie.cast.join(", ")}</span>
            </div>
          )}
          {movie.genres && movie.genres.length > 0 && (
            <div>
              <span className="text-gray-400 font-medium">Genres: </span>
              <span className="text-gray-200">{movie.genres.join(", ")}</span>
            </div>
          )}
          {movie.director && (
            <div>
              <span className="text-gray-400 font-medium">Director: </span>
              <span className="text-gray-200">{movie.director}</span>
            </div>
          )}
          <div>
            <span className="text-gray-400 font-medium">Player Protection: </span>
            <span className="text-emerald-400 font-semibold text-xs">🛡️ Ad-Shield Active (Zero Pop-ups)</span>
          </div>
        </div>
      </div>

      {/* Episodes Section for TV Series / Anime / Asian Dramas */}
      {isTvSeries && (
        <div id="episodes-section" className="w-full px-4 md:px-10 max-w-6xl mx-auto mt-10 z-0">
          <SeriesEpisodesSection
            tmdbId={movie.tmdbId}
            seriesId={movie.id}
            title={movie.title}
            backdropUrl={movie.bannerUrl || movie.posterUrl}
          />
        </div>
      )}

      {/* More Like This */}
      <div className="mt-16 w-full">
        <MovieRow title="More Like This" movies={similarMovies} />
      </div>
    </div>
  );
}
