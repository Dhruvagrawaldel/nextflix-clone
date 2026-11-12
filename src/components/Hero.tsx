"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Volume2, VolumeX, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import tmdbLoader from "@/lib/tmdbLoader";
import MoviePlayerModal from "@/components/MoviePlayerModal";
import { MovieItem, MOVIES_DATABASE } from "@/data/movies";

const DEFAULT_TRENDING_CLIPS: MovieItem[] = [
  {
    id: "tenzing",
    tmdbId: 1284000,
    title: "Tenzing",
    description:
      "The gripping true story of Sherpa Tenzing Norgay and Sir Edmund Hillary's monumental 1953 first ascent of Mount Everest.",
    bannerUrl:
      "https://images.unsplash.com/photo-1510312305653-8ed496efae75?q=80&w=1920&auto=format&fit=crop",
    posterUrl:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop",
    year: 2026,
    rating: "8.3",
    duration: "2h 15m",
    genres: ["Drama", "Adventure", "Biography"],
    type: "movie",
    director: "Jennifer Peedom",
    cast: ["Tom Hiddleston", "Willem Dafoe"],
    platform: "Apple TV",
    top10Rank: "#4 in Movies",
    certificate: "UA",
    trailerYoutubeId: "2S0QhGGO1gQ",
  },
  {
    id: "dune-part-two",
    tmdbId: 693134,
    title: "Dune: Part Two",
    description:
      "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    bannerUrl: "https://image.tmdb.org/t/p/original/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    posterUrl: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    year: 2024,
    rating: "8.6",
    duration: "2h 46m",
    genres: ["Sci-Fi", "Adventure", "Action"],
    type: "movie",
    director: "Denis Villeneuve",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"],
    platform: "Max",
    top10Rank: "#1 in Movies",
    certificate: "UA 16+",
    trailerYoutubeId: "Way9Dexny3w",
  },
  {
    id: "deadpool-and-wolverine",
    tmdbId: 533535,
    title: "Deadpool & Wolverine",
    description:
      "A listless Wade Wilson toils in civilian life until an existential threat arises, forcing him to team up with an even more reluctant Wolverine.",
    bannerUrl: "https://image.tmdb.org/t/p/original/yDHYTjA3R0jEjriirbeAnmKpZox.jpg",
    posterUrl: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    year: 2024,
    rating: "8.0",
    duration: "2h 08m",
    genres: ["Action", "Comedy", "Sci-Fi"],
    type: "movie",
    director: "Shawn Levy",
    cast: ["Ryan Reynolds", "Hugh Jackman", "Emma Corrin"],
    platform: "Disney+",
    top10Rank: "#2 in Movies",
    certificate: "A",
    trailerYoutubeId: "73_1biulkYk",
  },
  {
    id: "gladiator-ii",
    tmdbId: 933260,
    title: "Gladiator II",
    description:
      "Years after witnessing the death of revered Maximus, Lucius enters the Colosseum after his home is conquered by tyrannical Emperors.",
    bannerUrl: "https://image.tmdb.org/t/p/original/euYIwmwkmz95mnXvufEmbL69ovr.jpg",
    posterUrl: "https://image.tmdb.org/t/p/w500/2cxhvwyEwRlysAmRH4iodkvo0z5.jpg",
    year: 2024,
    rating: "7.9",
    duration: "2h 28m",
    genres: ["Action", "Adventure", "Drama"],
    type: "movie",
    director: "Ridley Scott",
    cast: ["Paul Mescal", "Pedro Pascal", "Denzel Washington"],
    platform: "Paramount+",
    top10Rank: "#3 in Movies",
    certificate: "A",
    trailerYoutubeId: "4rgYUipGJNo",
  },
  {
    id: "oppenheimer",
    tmdbId: 872585,
    title: "Oppenheimer",
    description:
      "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    bannerUrl: "https://image.tmdb.org/t/p/original/rM5Y09xC9YNiTH1VZaW6u3Z1m66.jpg",
    posterUrl: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    year: 2023,
    rating: "8.9",
    duration: "3h 00m",
    genres: ["Drama", "History", "Biography"],
    type: "movie",
    director: "Christopher Nolan",
    cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon"],
    platform: "Peacock",
    top10Rank: "#5 in Movies",
    certificate: "UA",
    trailerYoutubeId: "uYPbbksJxIg",
  },
];

interface HeroProps {
  movie?: MovieItem;
}

export default function Hero({ movie: initialMovie }: HeroProps) {
  const [trendingList, setTrendingList] = useState<MovieItem[]>(DEFAULT_TRENDING_CLIPS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlayingModal, setIsPlayingModal] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // ── Facade pattern: don't load YouTube iframe until after LCP ──
  // We show the backdrop image first. After 3 s (page settled + LCP done),
  // or when the user hovers the hero, we swap in the iframe.
  const [trailerReady, setTrailerReady] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Start trailer after 3 s — gives browser time to paint LCP first
  useEffect(() => {
    const t = setTimeout(() => setTrailerReady(true), 3000);
    return () => clearTimeout(t);
  }, []);

  // Fetch trending from API (non-blocking — happens after mount)
  useEffect(() => {
    async function loadTrending() {
      try {
        const res = await fetch("/api/hero-trending");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.trending) && data.trending.length > 0) {
            setTrendingList(data.trending);
          }
        }
      } catch {
        // silent — default clips are shown
      }
    }
    // Delay API call so it doesn't compete with critical resources
    const t = setTimeout(loadTrending, 2000);
    return () => clearTimeout(t);
  }, []);

  const currentMovie = trendingList[currentIndex] || initialMovie || MOVIES_DATABASE[0];
  const trailerId = currentMovie.trailerYoutubeId || "2S0QhGGO1gQ";

  // Reset trailer readiness when clip changes
  useEffect(() => {
    setTrailerReady(false);
    const t = setTimeout(() => setTrailerReady(true), 2500);
    return () => clearTimeout(t);
  }, [currentIndex]);

  // Mute/unmute via postMessage
  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      try {
        iframeRef.current?.contentWindow?.postMessage(
          JSON.stringify({ event: "command", func: next ? "mute" : "unMute", args: [] }),
          "*"
        );
      } catch {}
      return next;
    });
  }, []);

  const handlePrev = () =>
    setCurrentIndex((p) => (p === 0 ? trendingList.length - 1 : p - 1));

  const handleNext = useCallback(
    () => setCurrentIndex((p) => (p === trendingList.length - 1 ? 0 : p + 1)),
    [trendingList.length]
  );

  // Auto-advance every 28 s when muted and not hovered
  useEffect(() => {
    if (!isMuted || isHovered) return;
    const id = setInterval(handleNext, 28000);
    return () => clearInterval(id);
  }, [isMuted, isHovered, handleNext]);

  // Platform badge renderer (inline SVGs — no extra network request)
  const renderPlatformLogo = (platform?: string) => {
    const p = (platform || "").toLowerCase();
    if (p.includes("apple"))
      return (
        <div className="flex items-center gap-1 text-white font-bold text-xl md:text-2xl tracking-tighter opacity-95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
          <svg viewBox="0 0 170 170" className="w-5 h-5 sm:w-6 sm:h-6 fill-current" aria-hidden="true">
            <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.74 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.07-7.65-7.85-11.87-14.34-5.99-9.13-10.74-19.46-14.24-30.98-3.5-11.52-5.25-22.37-5.25-32.55 0-14.78 3.73-26.65 11.2-35.61 7.47-8.96 17.06-13.52 28.78-13.68 4.8 0 10.15 1.25 16.06 3.75 5.91 2.5 9.72 3.84 11.44 4.02 2.14-.38 6.27-1.87 12.39-4.47 6.12-2.6 11.66-3.73 16.63-3.4 12.39.88 22.32 5.51 29.79 13.88-10.89 6.53-16.22 15.6-16 27.21.21 9.03 3.63 16.63 10.27 22.8 6.64 6.17 14.54 9.79 23.71 10.87-2.28 6.96-4.99 13.91-8.13 20.87zM119.22 31.84c0-7.39 2.65-14.28 7.95-20.67 5.3-6.39 11.88-10.45 19.74-12.17.65 1.63.98 3.37.98 5.22 0 7.39-2.77 14.45-8.31 21.18-5.54 6.74-12.31 10.77-20.31 12.1-.05-1.85-.05-3.75-.05-5.66z" />
          </svg>
          <span className="font-semibold text-lg sm:text-xl tracking-tight -ml-0.5">tv</span>
        </div>
      );
    if (p.includes("max"))
      return <span className="font-black text-2xl md:text-3xl tracking-tighter text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">MAX</span>;
    if (p.includes("disney"))
      return (
        <span className="font-black italic text-xl md:text-2xl text-blue-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
          Disney<span className="text-white">+</span>
        </span>
      );
    if (p.includes("peacock"))
      return (
        <span className="font-extrabold text-lg md:text-xl text-neutral-100 tracking-wider drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] uppercase">
          Peacock
        </span>
      );
    return (
      <span className="font-bold text-lg md:text-xl text-neutral-200 tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
        {platform || "Screenscape"}
      </span>
    );
  };

  return (
    <>
      <section
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full px-2 sm:px-6 md:px-10 pt-24 sm:pt-28 lg:pt-24 pb-4"
      >
        <div className="relative w-full h-[62vh] sm:h-[68vh] md:h-[75vh] lg:h-[82vh] min-h-[480px] max-h-[780px] rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/95 bg-black flex flex-col justify-end">

          {/* ── BACKGROUND ─────────────────────────────────────── */}
          <div className="absolute inset-0 w-full h-full overflow-hidden select-none">
            {/* LCP Image: priority + fetchpriority="high", no lazy loading */}
            <Image
              src={currentMovie.bannerUrl}
              alt={`${currentMovie.title} hero banner`}
              fill
              priority                        // fetchpriority="high" + preload
              loader={currentMovie.bannerUrl.includes("image.tmdb.org") || currentMovie.bannerUrl.startsWith("/") ? tmdbLoader : undefined}
              unoptimized={!currentMovie.bannerUrl.includes("image.tmdb.org") && !currentMovie.bannerUrl.startsWith("/")}
              sizes="100vw"
              quality={75}
              className={`object-cover transition-opacity duration-1000 ${
                trailerReady ? "opacity-30" : "opacity-90"
              }`}
            />

            {/* ── TRAILER FACADE: load iframe only after delay ── */}
            {trailerReady && (
              <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
                <iframe
                  ref={iframeRef}
                  key={trailerId}
                  src={`https://www.youtube-nocookie.com/embed/${trailerId}?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&loop=1&playlist=${trailerId}&playsinline=1&modestbranding=1&enablejsapi=1&iv_load_policy=3&disablekb=1&fs=0`}
                  title={`${currentMovie.title} Trailer`}
                  className="w-[140%] h-[140%] -ml-[20%] -mt-[10%] object-cover"
                  allow="autoplay; encrypted-media"
                  loading="lazy"
                />
              </div>
            )}

            {/* Cinematic gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d]/80 via-[#0b0b0d]/20 to-transparent pointer-events-none z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-transparent pointer-events-none z-10" />
          </div>

          {/* Platform badge */}
          <div className="absolute top-5 right-5 sm:top-7 sm:right-7 md:top-8 md:right-8 z-20 select-none">
            {renderPlatformLogo(currentMovie.platform)}
          </div>

          {/* Prev / Next arrows */}
          <div className="absolute inset-y-0 left-3 right-3 hidden md:flex items-center justify-between z-20 pointer-events-none">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous trending movie"
              className="pointer-events-auto p-2 rounded-full bg-black/40 hover:bg-black/70 text-white/70 hover:text-white border border-white/10 backdrop-blur-md transition-all opacity-0 hover:opacity-100 cursor-pointer shadow-lg focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next trending movie"
              className="pointer-events-auto p-2 rounded-full bg-black/40 hover:bg-black/70 text-white/70 hover:text-white border border-white/10 backdrop-blur-md transition-all opacity-0 hover:opacity-100 cursor-pointer shadow-lg focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Bottom content */}
          <div className="relative z-20 w-full p-6 sm:p-8 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMovie.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-[0.14em] sm:tracking-[0.18em] uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] select-none leading-tight">
                    {currentMovie.title}
                  </h1>
                  <div className="flex items-center flex-wrap gap-2 text-xs sm:text-sm font-semibold text-neutral-200 mt-3 mb-6 drop-shadow-md">
                    <span className="flex items-center gap-1 text-white">
                      <span className="text-amber-400" aria-hidden="true">★</span>
                      {String(currentMovie.rating).replace("%", "") || "8.3"}
                    </span>
                    <span className="text-neutral-500" aria-hidden="true">•</span>
                    <span className="capitalize">{currentMovie.type === "tv" ? "TV Series" : "Movie"}</span>
                    <span className="text-neutral-500" aria-hidden="true">•</span>
                    <span>{currentMovie.genres[0] || "Drama"}</span>
                    <span className="text-neutral-500" aria-hidden="true">•</span>
                    <span>{currentMovie.year || 2024}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setIsPlayingModal(true)}
                  aria-label={`Play ${currentMovie.title}`}
                  className="flex items-center gap-2.5 bg-white hover:bg-neutral-200 text-black px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-black/50 cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                >
                  <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current" aria-hidden="true" />
                  <span>Play</span>
                </button>
                <Link
                  href={`/movie/${currentMovie.id || "tenzing"}`}
                  aria-label={`More info about ${currentMovie.title}`}
                  className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-5 sm:px-7 py-2.5 sm:py-3 rounded-full font-semibold text-sm sm:text-base backdrop-blur-md transition-all border border-white/10 transform hover:scale-105 active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                >
                  More Info
                </Link>
              </div>

              {/* Slide indicators */}
              <div className="flex items-center gap-1.5 mt-5" role="tablist" aria-label="Trending clips">
                {trendingList.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Switch to ${item.title}`}
                    aria-selected={currentIndex === idx}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${
                      currentIndex === idx ? "w-8 bg-white" : "w-2 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Sound toggle + badges */}
            <div className="flex items-center justify-between w-full md:w-auto md:flex-col md:items-end gap-3 select-none shrink-0 mt-1 md:mt-0">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? "Unmute trailer audio" : "Mute trailer audio"}
                aria-pressed={!isMuted}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/20 bg-black/50 hover:bg-black/75 backdrop-blur-md flex items-center justify-center text-white cursor-pointer transition-transform hover:scale-110 active:scale-95 shadow-lg shadow-black/60 focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-300" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" aria-hidden="true" />
                )}
              </button>

              <div className="flex items-center gap-2">
                <div className="flex items-center bg-black/75 border border-neutral-700/80 rounded px-1.5 py-0.5 gap-1.5 backdrop-blur-md">
                  <span className="bg-[#E50914] text-white font-black text-[9px] px-1 rounded-sm uppercase leading-tight">
                    TOP 10
                  </span>
                  <span className="text-[11px] font-bold text-white tracking-tight">
                    {currentMovie.top10Rank || "#1 in Movies"}
                  </span>
                </div>
                <div className="border border-neutral-600 bg-neutral-900/80 rounded px-2 py-0.5 text-[11px] font-bold text-neutral-300 backdrop-blur-md">
                  {currentMovie.certificate || "UA"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Player modal — rendered only when open (lazy loaded) */}
      {isPlayingModal && (
        <MoviePlayerModal
          isOpen={isPlayingModal}
          onOpenChange={setIsPlayingModal}
          movieId={currentMovie.id}
          tmdbId={currentMovie.tmdbId}
          title={currentMovie.title}
          type={currentMovie.type || "movie"}
          showButton={false}
        />
      )}
    </>
  );
}
