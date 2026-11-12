"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Play, Download, Film, Check, Loader2, ChevronLeft, X } from "lucide-react";
import VideoPlayerEmbedComponent from "@/components/VideoPlayerEmbed";

export interface EpisodeItem {
  episode_number: number;
  name: string;
  overview: string;
  still_path: string | null;
  runtime: number | null;
  vote_average: number;
  air_date: string;
  season_number: number;
}

export interface SeasonMeta {
  season_number: number;
  episode_count: number;
  name: string;
}

interface SeriesEpisodesSectionProps {
  tmdbId?: string | number;
  seriesId?: string | number;
  title?: string;
  backdropUrl?: string;
  initialSeason?: number;
}

export default function SeriesEpisodesSection({
  tmdbId,
  seriesId,
  title = "Series",
  backdropUrl,
  initialSeason = 1,
}: SeriesEpisodesSectionProps) {
  const [seasons, setSeasons] = useState<SeasonMeta[]>([]);
  const [activeSeason, setActiveSeason] = useState(initialSeason);
  const [episodes, setEpisodes] = useState<EpisodeItem[]>([]);
  const [isLoadingEpisodes, setIsLoadingEpisodes] = useState(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Selection state — clicking an episode card selects it (no player yet)
  const [selectedEpisodeNum, setSelectedEpisodeNum] = useState<number | null>(null);

  // Player state — only true after user explicitly clicks "Watch Episode"
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [playerSeason, setPlayerSeason] = useState(initialSeason);
  const [playerEpisode, setPlayerEpisode] = useState(1);

  // Derived: the currently selected episode object
  const selectedEpisode = episodes.find((ep) => ep.episode_number === selectedEpisodeNum) ?? null;

  // Load Seasons list
  useEffect(() => {
    if (!tmdbId) {
      setSeasons(
        Array.from({ length: 4 }, (_, i) => ({
          season_number: i + 1,
          episode_count: 10,
          name: `Season ${i + 1}`,
        }))
      );
      return;
    }

    async function fetchSeasons() {
      try {
        const res = await fetch(`/api/tv-season?id=${tmdbId}`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.seasons) && data.seasons.length > 0) {
            setSeasons(data.seasons);
            if (!data.seasons.some((s: SeasonMeta) => s.season_number === activeSeason)) {
              setActiveSeason(data.seasons[0].season_number);
            }
          } else {
            const num = data.number_of_seasons || 1;
            setSeasons(
              Array.from({ length: num }, (_, i) => ({
                season_number: i + 1,
                episode_count: 10,
                name: `Season ${i + 1}`,
              }))
            );
          }
        }
      } catch (err) {
        console.warn("Could not fetch seasons list:", err);
      }
    }

    fetchSeasons();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tmdbId]);

  // Load Episodes when activeSeason changes; also reset selection
  useEffect(() => {
    setSelectedEpisodeNum(null);

    if (!tmdbId) {
      setEpisodes(
        Array.from({ length: 8 }, (_, i) => ({
          episode_number: i + 1,
          name: `Episode ${i + 1}`,
          overview: "Enjoy high-definition streaming for this episode with multi-audio servers.",
          still_path: backdropUrl || null,
          runtime: 45,
          vote_average: 8.4,
          air_date: "2024",
          season_number: activeSeason,
        }))
      );
      return;
    }

    async function fetchEpisodes() {
      setIsLoadingEpisodes(true);
      try {
        const res = await fetch(`/api/tv-season?id=${tmdbId}&season=${activeSeason}`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.episodes) && data.episodes.length > 0) {
            setEpisodes(data.episodes);
          } else {
            setEpisodes(
              Array.from({ length: 10 }, (_, i) => ({
                episode_number: i + 1,
                name: `Episode ${i + 1}`,
                overview: "Episode stream available on Screenscape server.",
                still_path: backdropUrl || null,
                runtime: 45,
                vote_average: 8.2,
                air_date: "",
                season_number: activeSeason,
              }))
            );
          }
        }
      } catch (err) {
        console.error("Failed to load season episodes:", err);
      } finally {
        setIsLoadingEpisodes(false);
      }
    }

    fetchEpisodes();
  }, [tmdbId, activeSeason, backdropUrl]);

  // Called when user explicitly clicks "Watch Episode" on the selected episode
  const handleWatchEpisode = () => {
    if (!selectedEpisode) return;
    setPlayerSeason(activeSeason);
    setPlayerEpisode(selectedEpisode.episode_number);
    setIsPlayerOpen(true);
  };

  // Called when the player's "Back to Episodes" / close button is clicked
  const handleClosePlayer = () => {
    setIsPlayerOpen(false);
  };

  const handleDownload = (e: React.MouseEvent, ep: EpisodeItem) => {
    e.stopPropagation();
    const message = `Downloading Season ${activeSeason} Episode ${ep.episode_number}: ${ep.name}`;
    setDownloadToast(message);
    setTimeout(() => setDownloadToast(null), 2800);
  };

  // ──────────────────────────────────────────────────────────────────────────
  // PLAYER VIEW — full-width inline player with a "Back to Episodes" header
  // ──────────────────────────────────────────────────────────────────────────
  if (isPlayerOpen) {
    return (
      <section className="w-full my-4">
        {/* "Back to Episodes" bar */}
        <div className="flex items-center justify-between mb-3 px-0.5">
          <button
            type="button"
            onClick={handleClosePlayer}
            aria-label="Back to episodes list"
            className="flex items-center gap-2 text-sm font-semibold text-neutral-300 hover:text-white bg-neutral-800/80 hover:bg-neutral-700 border border-neutral-700 hover:border-neutral-500 px-4 py-2 rounded-lg transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            Back to Episodes
          </button>
          <span className="text-xs text-neutral-500 font-medium">
            {title} · S{playerSeason} E{playerEpisode}
          </span>
          <button
            type="button"
            onClick={handleClosePlayer}
            className="w-8 h-8 rounded-full bg-neutral-800/80 border border-neutral-700 hover:bg-red-600/20 hover:border-red-500 text-neutral-400 hover:text-white flex items-center justify-center transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
            aria-label="Close episode player"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Inline player */}
        <div className="bg-[#18181b] border border-neutral-800/80 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
          <VideoPlayerEmbedComponent
            movieId={seriesId}
            tmdbId={tmdbId}
            type="tv"
            title={title}
            initialSeason={playerSeason}
            initialEpisode={playerEpisode}
            onClose={handleClosePlayer}
          />
        </div>
      </section>
    );
  }

  // ──────────────────────────────────────────────────────────────────────────
  // EPISODE SELECTION VIEW
  // ──────────────────────────────────────────────────────────────────────────
  return (
    <>
      <section className="w-full my-8">
        {/* Section Header */}
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
            Episodes
          </h2>

          {/* Horizontal Season Navigation Bar */}
          <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide border-b border-neutral-800" role="tablist" aria-label="Seasons">
            {seasons.map((s) => {
              const isActive = s.season_number === activeSeason;
              return (
                <button
                  key={s.season_number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Season ${s.season_number}`}
                  onClick={() => setActiveSeason(s.season_number)}
                  className={`text-sm sm:text-base font-semibold pb-2.5 transition-all cursor-pointer whitespace-nowrap select-none focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${
                    isActive
                      ? "text-white font-bold border-b-2 border-white"
                      : "text-neutral-400 hover:text-white border-b-2 border-transparent"
                  }`}
                >
                  Season {s.season_number}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected episode "Watch Episode" sticky bar */}
        {selectedEpisode && (
          <div className="mb-3 p-3 bg-red-600/10 border border-red-500/30 rounded-xl flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-1 duration-200">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0" />
              <span className="text-sm font-semibold text-white truncate">
                S{activeSeason} E{selectedEpisode.episode_number}
                {selectedEpisode.name ? ` · ${selectedEpisode.name}` : ""}
              </span>
            </div>
            <button
              type="button"
              onClick={handleWatchEpisode}
              aria-label={`Watch Season ${activeSeason} Episode ${selectedEpisode.episode_number}`}
              className="shrink-0 flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold text-sm px-5 py-2 rounded-lg shadow-lg shadow-red-600/40 hover:scale-105 active:scale-95 transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              Watch Episode
            </button>
          </div>
        )}

        {/* Dark Rounded Container for Episode Rows */}
        <div className="bg-[#18181b]/80 border border-neutral-800/80 rounded-2xl md:rounded-3xl p-3 sm:p-5 md:p-6 shadow-2xl backdrop-blur-md space-y-3">
          {isLoadingEpisodes ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3 text-neutral-400">
              <Loader2 className="w-7 h-7 text-red-500 animate-spin" />
              <span className="text-sm font-medium">Loading episodes for Season {activeSeason}...</span>
            </div>
          ) : episodes.length > 0 ? (
            episodes.map((ep) => {
              const isSelected = ep.episode_number === selectedEpisodeNum;
              return (
                <div
                  key={`${ep.season_number}-${ep.episode_number}`}
                  onClick={() =>
                    setSelectedEpisodeNum(isSelected ? null : ep.episode_number)
                  }
                  className={`relative border rounded-xl p-2.5 sm:p-4 flex items-center justify-between gap-2.5 sm:gap-5 transition-all duration-200 group cursor-pointer shadow-sm ${
                    isSelected
                      ? "bg-[#25252b] border-red-500/70 shadow-red-500/10 shadow-md ring-1 ring-red-500/30"
                      : "bg-[#222226]/85 hover:bg-[#2b2b32] border-neutral-800/90 hover:border-neutral-700/90"
                  }`}
                >
                  {/* Selected indicator badge */}
                  {isSelected && (
                    <div className="absolute top-2 right-2 sm:top-3 sm:right-3 w-5 h-5 rounded-full bg-red-600 flex items-center justify-center z-10">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}

                  {/* Left: Thumbnail with Hover Play Button */}
                  <div
                    className={`relative w-24 sm:w-36 md:w-44 aspect-video rounded-lg overflow-hidden shrink-0 bg-neutral-900 border transition-colors ${
                      isSelected ? "border-red-500/40" : "border-white/5"
                    }`}
                  >
                    {ep.still_path ? (
                      <Image
                        src={ep.still_path}
                        alt={ep.name}
                        fill
                        unoptimized
                        quality={75}
                        sizes="180px"
                        className={`object-cover transition-transform duration-300 ${
                          isSelected ? "scale-105" : "group-hover:scale-105"
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-neutral-800 text-neutral-500">
                        <Film className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                    )}

                    {/* Play Overlay */}
                    <div
                      className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-200 ${
                        isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                        <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black fill-black ml-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Center: Title + Metadata + Description */}
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`font-bold text-xs sm:text-base transition-colors line-clamp-1 ${
                        isSelected ? "text-red-400" : "text-white group-hover:text-red-400"
                      }`}
                    >
                      {ep.name || `Episode ${ep.episode_number}`}
                    </h3>

                    <div className="text-[11px] sm:text-xs text-neutral-400 font-medium mt-0.5 flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      <span>E{ep.episode_number}</span>
                      {ep.air_date && (
                        <>
                          <span className="text-neutral-600">•</span>
                          <span>{ep.air_date}</span>
                        </>
                      )}
                      {ep.runtime && (
                        <>
                          <span className="text-neutral-600">•</span>
                          <span>{ep.runtime}m</span>
                        </>
                      )}
                    </div>

                    {ep.overview ? (
                      <p className="text-[11px] sm:text-xs text-neutral-400/90 line-clamp-1 sm:line-clamp-2 mt-1 leading-relaxed max-w-3xl">
                        {ep.overview}
                      </p>
                    ) : (
                      <p className="text-[11px] sm:text-xs text-neutral-500 line-clamp-1 mt-1 italic">
                        Stream episode in Full HD with multi-server playback.
                      </p>
                    )}

                    {/* Inline "Watch Episode" button — only shown when this episode is selected */}
                    {isSelected && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleWatchEpisode();
                        }}
                        aria-label={`Watch Season ${activeSeason} Episode ${ep.episode_number}`}
                        className="mt-2.5 flex items-center gap-1.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-4 py-1.5 rounded-lg shadow-md shadow-red-600/30 hover:scale-105 active:scale-95 transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                      >
                        <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                        Watch Episode
                      </button>
                    )}
                  </div>

                  {/* Right: Circular Download Button */}
                  <button
                    type="button"
                    onClick={(e) => handleDownload(e, ep)}
                    title="Download episode"
                    aria-label={`Download Season ${activeSeason} Episode ${ep.episode_number}`}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-neutral-800/90 hover:bg-neutral-700 text-neutral-300 hover:text-white flex items-center justify-center border border-neutral-700/60 shrink-0 cursor-pointer transition-colors shadow-sm focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                  >
                    <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                  </button>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center text-neutral-400 text-sm">
              No episodes found for this season.
            </div>
          )}
        </div>

        {/* Bottom hint when no episode is selected yet */}
        {!selectedEpisode && episodes.length > 0 && !isLoadingEpisodes && (
          <p className="text-center text-neutral-500 text-xs mt-3">
            👆 Click an episode to select it, then press <span className="text-red-400 font-semibold">Watch Episode</span> to start streaming.
          </p>
        )}
      </section>

      {/* Download Toast Notification */}
      {downloadToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 border border-neutral-700 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{downloadToast}</span>
        </div>
      )}
    </>
  );
}
