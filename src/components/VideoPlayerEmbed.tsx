"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  videoPlayerEmbed,
  WatchHistoryItem,
  STREAM_SERVERS,
  StreamServerId,
} from "@/lib/videoPlayerEmbed";
import { MOVIES_DATABASE } from "@/data/movies";
import Image from "next/image";
import {
  Globe,
  Tv,
  Film,
  RotateCcw,
  History,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  ListVideo,
  Play,
  X,
  ShieldCheck,
  Server,
  ChevronDown,
  Clock,
  Star,
  Download,
  Zap,
} from "lucide-react";

interface VideoPlayerEmbedProps {
  movieId?: string | number;
  tmdbId?: string | number;
  src?: string;
  type?: "movie" | "tv";
  title?: string;
  initialSeason?: number;
  initialEpisode?: number;
  initialLanguage?: string;
  initialServer?: StreamServerId;
  className?: string;
  onClose?: () => void;
}

interface EpisodeInfo {
  episode_number: number;
  name: string;
  overview: string;
  still_path: string | null;
  runtime: number | null;
  vote_average: number;
  air_date: string;
  season_number: number;
}

interface SeasonInfo {
  season_number: number;
  episode_count: number;
  name: string;
}

const LANGUAGES = [
  { code: "", label: "Auto / Default (Hindi)" },
  { code: "hindi", label: "Hindi" },
  { code: "eng", label: "English" },
  { code: "es", label: "Spanish" },
  { code: "fr", label: "French" },
  { code: "de", label: "German" },
];

export default function VideoPlayerEmbedComponent({
  movieId,
  tmdbId,
  src,
  type = "movie",
  title,
  initialSeason = 1,
  initialEpisode = 1,
  initialLanguage = "",
  initialServer = "screenscape",
  className = "",
  onClose,
}: VideoPlayerEmbedProps) {
  const [selectedServer, setSelectedServer] = useState<StreamServerId>(initialServer);
  const [language, setLanguage] = useState(initialLanguage);
  const [season, setSeason] = useState(initialSeason);
  const [episode, setEpisode] = useState(initialEpisode);
  const [seasonInput, setSeasonInput] = useState(String(initialSeason));
  const [episodeInput, setEpisodeInput] = useState(String(initialEpisode));
  const [showEpisodePicker, setShowEpisodePicker] = useState(false);
  const [pickerSeason, setPickerSeason] = useState(initialSeason);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // Netflix-style episode data
  const [seasons, setSeasons] = useState<SeasonInfo[]>([]);
  const [episodes, setEpisodes] = useState<EpisodeInfo[]>([]);
  const [episodesLoading, setEpisodesLoading] = useState(false);
  const [seasonsLoading, setSeasonsLoading] = useState(false);
  const [showSeasonDropdown, setShowSeasonDropdown] = useState(false);

  const [watchHistory, setWatchHistory] = useState<WatchHistoryItem[] | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const saved = localStorage.getItem("screenscape_watch_history");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [historySynced, setHistorySynced] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const effectiveId = tmdbId || movieId || "597";
  const tmdbNumericId = String(effectiveId).match(/\d+/)?.[0] || "";

  const currentMovieData = MOVIES_DATABASE.find(
    (m) =>
      m.id.toLowerCase() === String(movieId || "").toLowerCase() ||
      String(m.tmdbId).toLowerCase() === String(effectiveId).toLowerCase()
  );
  const isDexterResurrection =
    title?.toLowerCase().includes("resurrection") ||
    String(effectiveId).includes("32252772") ||
    String(movieId).includes("dexter-resurrection");
  const trailerId =
    currentMovieData?.trailerYoutubeId ||
    (isDexterResurrection ? "zGfqYh_O2mw" : undefined);
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);

  useEffect(() => {
    if (initialSeason !== undefined) {
      setSeason(initialSeason);
      setSeasonInput(String(initialSeason));
      setPickerSeason(initialSeason);
    }
  }, [initialSeason]);

  useEffect(() => {
    if (initialEpisode !== undefined) {
      setEpisode(initialEpisode);
      setEpisodeInput(String(initialEpisode));
    }
  }, [initialEpisode]);

  // Fetch season list for TV shows
  useEffect(() => {
    if (type !== "tv" || !tmdbNumericId) return;
    setSeasonsLoading(true);
    fetch(`/api/tv-season?id=${tmdbNumericId}`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.seasons) && data.seasons.length > 0) {
          setSeasons(data.seasons);
        } else {
          setSeasons([{ season_number: 1, episode_count: 12, name: "Season 1" }]);
        }
      })
      .catch(() => setSeasons([{ season_number: 1, episode_count: 12, name: "Season 1" }]))
      .finally(() => setSeasonsLoading(false));
  }, [type, tmdbNumericId]);

  // Fetch episodes when panel opens or season changes
  useEffect(() => {
    if (type !== "tv" || !tmdbNumericId || !showEpisodePicker) return;
    setEpisodesLoading(true);
    fetch(`/api/tv-season?id=${tmdbNumericId}&season=${pickerSeason}`)
      .then((r) => r.json())
      .then((data) => {
        setEpisodes(Array.isArray(data.episodes) ? data.episodes : []);
      })
      .catch(() => setEpisodes([]))
      .finally(() => setEpisodesLoading(false));
  }, [type, tmdbNumericId, pickerSeason, showEpisodePicker]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowSeasonDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const showToast = useCallback((msg: string) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage(msg);
    toastTimeoutRef.current = setTimeout(() => setToastMessage(null), 2800);
  }, []);

  const embedUrl = isPlayingTrailer && trailerId
    ? `https://www.youtube-nocookie.com/embed/${trailerId}?autoplay=1&rel=0`
    : src && season === initialSeason && episode === initialEpisode
    ? src
    : type === "tv"
    ? videoPlayerEmbed.getTVEpisodeUrl(effectiveId, season, episode, language, selectedServer)
    : src || videoPlayerEmbed.getMovieUrl(effectiveId, language, selectedServer);

  const handleSeasonChange = (newSeason: number) => {
    const val = Math.max(1, newSeason);
    setSeason(val);
    setSeasonInput(String(val));
    setPickerSeason(val);
    setEpisode(1);
    setEpisodeInput("1");
    showToast(`Switched to Season ${val} • Episode 1`);
  };

  const handleEpisodeChange = (newEp: number, targetSeason?: number) => {
    const epVal = Math.max(1, newEp);
    const seasonVal = targetSeason !== undefined ? Math.max(1, targetSeason) : season;
    if (targetSeason !== undefined && targetSeason !== season) {
      setSeason(seasonVal);
      setSeasonInput(String(seasonVal));
      setPickerSeason(seasonVal);
    }
    setEpisode(epVal);
    setEpisodeInput(String(epVal));
    showToast(`Playing Season ${seasonVal} • Episode ${epVal}`);
  };

  const handlePrevEpisode = () => { if (episode > 1) handleEpisodeChange(episode - 1); };
  const handleNextEpisode = () => handleEpisodeChange(episode + 1);

  const handleSeasonInputChange = (val: string) => {
    setSeasonInput(val);
    const parsed = parseInt(val, 10);
    if (!isNaN(parsed) && parsed >= 1) {
      setSeason(parsed); setPickerSeason(parsed); setEpisode(1); setEpisodeInput("1");
      showToast(`Switched to Season ${parsed} • Episode 1`);
    }
  };
  const handleSeasonInputBlur = () => {
    const parsed = parseInt(seasonInput, 10);
    if (isNaN(parsed) || parsed < 1) setSeasonInput(String(season));
    else { setSeason(parsed); setSeasonInput(String(parsed)); }
  };
  const handleEpisodeInputChange = (val: string) => {
    setEpisodeInput(val);
    const parsed = parseInt(val, 10);
    if (!isNaN(parsed) && parsed >= 1) { setEpisode(parsed); showToast(`Playing Season ${season} • Episode ${parsed}`); }
  };
  const handleEpisodeInputBlur = () => {
    const parsed = parseInt(episodeInput, 10);
    if (isNaN(parsed) || parsed < 1) setEpisodeInput(String(episode));
    else { setEpisode(parsed); setEpisodeInput(String(parsed)); }
  };

  const requestWatchHistory = useCallback(() => {
    const iframe = iframeRef.current || (document.getElementById("screenscape-player") as HTMLIFrameElement | null);
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.postMessage({ type: "SCREENSCAPE_GET_WATCH_HISTORY_WITH_PROGRESS", requestId: `history-${Date.now()}` }, videoPlayerEmbed.origin);
        setHistorySynced(true);
        setTimeout(() => setHistorySynced(false), 2500);
      } catch (err) { console.error("postMessage error:", err); }
    }
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== videoPlayerEmbed.origin && event.origin !== "https://web.screenscape.fun") return;
      if (event.data?.type === "SCREENSCAPE_WATCH_HISTORY_WITH_PROGRESS_RESPONSE" && event.data.watchHistory) {
        setWatchHistory(event.data.watchHistory);
        try { localStorage.setItem("screenscape_watch_history", JSON.stringify(event.data.watchHistory)); } catch {}
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const handleIframeLoaded = () => setTimeout(() => requestWatchHistory(), 1200);

  const currentSeasonInfo = seasons.find((s) => s.season_number === pickerSeason);
  const currentEpisodeCount = currentSeasonInfo?.episode_count ?? 12;

  return (
    <div className={`relative w-full bg-neutral-950 rounded-2xl border border-white/10 overflow-hidden shadow-2xl ${className}`}>
      {/* Toast */}
      {toastMessage && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-40 px-4 py-2 bg-neutral-900/95 border border-red-500/40 text-white text-xs font-semibold rounded-full shadow-2xl backdrop-blur-md flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <Play className="w-3.5 h-3.5 text-red-500 fill-current" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 md:px-4 py-2 bg-neutral-900/95 border-b border-white/10 text-sm">
        <div className="flex items-center gap-2 text-white font-medium min-w-0">
          {type === "tv" ? <Tv className="w-4 h-4 text-red-500 shrink-0" /> : <Film className="w-4 h-4 text-red-500 shrink-0" />}
          <span className="truncate max-w-[130px] sm:max-w-[180px] md:max-w-xs font-semibold text-xs md:text-sm">
            {title || (type === "tv" ? "TV Series Player" : "Movie Player")}
          </span>
          <span title="Ad-Shield Active" className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/70 border border-emerald-600/50 px-2 py-0.5 rounded-full inline-flex items-center gap-1 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />Ad-Shield
          </span>
          {type === "tv" && (
            <span className="text-[11px] text-neutral-200 bg-red-950/40 border border-red-800/50 px-2 py-0.5 rounded font-mono font-semibold shrink-0">
              S{season}:E{episode}
            </span>
          )}
        </div>

        {/* Server Switcher */}
        <div className="flex items-center bg-neutral-800/90 border border-neutral-700/80 rounded-lg p-0.5 text-xs">
          <div className="hidden sm:flex items-center gap-1 px-1.5 text-neutral-400 text-[11px]">
            <Server className="w-3 h-3 text-red-500" /><span>Server:</span>
          </div>
          <select value={selectedServer} onChange={(e) => { const srv = e.target.value as StreamServerId; setSelectedServer(srv); const s = STREAM_SERVERS.find((x) => x.id === srv); showToast(`Switched to ${s?.name || srv}`); }} className="bg-neutral-900 text-white text-[11px] font-semibold px-2 py-0.5 rounded focus:outline-none focus:ring-1 focus:ring-red-500 cursor-pointer">
            {STREAM_SERVERS.map((srv) => <option key={srv.id} value={srv.id}>{srv.name} ({srv.badge})</option>)}
          </select>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
          {type === "tv" && (
            <div className="flex items-center gap-1.5">
              {/* Season stepper */}
              <div className="flex items-center bg-neutral-800/90 border border-neutral-700 rounded-lg overflow-hidden text-xs">
                <span className="px-1.5 text-neutral-400 font-medium select-none text-[11px]">S</span>
                <button type="button" aria-label="Decrease season" onClick={() => handleSeasonChange(season - 1)} disabled={season <= 1} className="p-1 text-neutral-300 hover:text-white hover:bg-neutral-700 disabled:opacity-25 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"><Minus className="w-3 h-3" aria-hidden="true" /></button>
                <input type="text" aria-label="Season number" value={seasonInput} onChange={(e) => handleSeasonInputChange(e.target.value)} onBlur={handleSeasonInputBlur} onKeyDown={(e) => e.key === "Enter" && handleSeasonInputBlur()} className="w-7 py-0.5 bg-neutral-900 text-white font-semibold text-center focus:outline-none focus:ring-1 focus:ring-red-500 text-xs" />
                <button type="button" aria-label="Increase season" onClick={() => handleSeasonChange(season + 1)} className="p-1 text-neutral-300 hover:text-white hover:bg-neutral-700 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"><Plus className="w-3 h-3" aria-hidden="true" /></button>
              </div>
              {/* Episode stepper */}
              <div className="flex items-center bg-neutral-800/90 border border-neutral-700 rounded-lg overflow-hidden text-xs">
                <span className="px-1.5 text-neutral-400 font-medium select-none text-[11px]">E</span>
                <button type="button" aria-label="Decrease episode" onClick={handlePrevEpisode} disabled={episode <= 1} className="p-1 text-neutral-300 hover:text-white hover:bg-neutral-700 disabled:opacity-25 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"><Minus className="w-3 h-3" aria-hidden="true" /></button>
                <input type="text" aria-label="Episode number" value={episodeInput} onChange={(e) => handleEpisodeInputChange(e.target.value)} onBlur={handleEpisodeInputBlur} onKeyDown={(e) => e.key === "Enter" && handleEpisodeInputBlur()} className="w-7 py-0.5 bg-neutral-900 text-white font-semibold text-center focus:outline-none focus:ring-1 focus:ring-red-500 text-xs" />
                <button type="button" aria-label="Increase episode" onClick={handleNextEpisode} className="p-1 text-neutral-300 hover:text-white hover:bg-neutral-700 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"><Plus className="w-3 h-3" aria-hidden="true" /></button>
              </div>
              <button type="button" aria-label="Previous episode" onClick={handlePrevEpisode} disabled={episode <= 1} className="flex items-center gap-0.5 text-xs text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 disabled:opacity-30 px-2 py-1 rounded-lg border border-neutral-700 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none">
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" /><span className="hidden sm:inline text-[11px]">Prev</span>
              </button>
              <button type="button" aria-label="Next episode" onClick={handleNextEpisode} className="flex items-center gap-0.5 text-xs text-white bg-red-600 hover:bg-red-700 px-2.5 py-1 rounded-lg transition-colors font-medium shadow-md shadow-red-600/30 cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none">
                <span className="text-[11px]">Next Ep</span><ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button type="button" aria-label="Toggle episode picker" aria-expanded={showEpisodePicker} onClick={() => { setPickerSeason(season); setShowEpisodePicker((p) => !p); }} className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${showEpisodePicker ? "bg-red-600 text-white border-red-500 shadow-lg shadow-red-600/30" : "bg-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-700 border-neutral-700"}`}>
                <ListVideo className="w-3.5 h-3.5" aria-hidden="true" /><span className="hidden md:inline text-[11px]">Episodes</span>
              </button>
            </div>
          )}
          <div className="flex items-center gap-1 text-xs">
            <Globe className="w-3.5 h-3.5 text-neutral-400 shrink-0" aria-hidden="true" />
            <select aria-label="Select audio language" value={language} onChange={(e) => setLanguage(e.target.value)} className="bg-neutral-800 text-white text-[11px] px-2 py-1 rounded-lg border border-neutral-700 focus:outline-none focus:border-red-500 cursor-pointer">
              {LANGUAGES.map((lang) => <option key={lang.code} value={lang.code}>{lang.label}</option>)}
            </select>
          </div>
          <button type="button" aria-label={historySynced ? "Watch history synced" : "Sync watch history"} onClick={requestWatchHistory} className="flex items-center gap-1 text-xs text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 px-2 py-1 rounded-lg border border-neutral-700 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none">
            {historySynced ? <><CheckCircle className="w-3.5 h-3.5 text-green-400" aria-hidden="true" /><span className="hidden lg:inline text-green-400 text-[11px]">Synced</span></> : <><History className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" /><span className="hidden lg:inline text-[11px]">Sync</span></>}
          </button>
          <button type="button" aria-label="Reload player" onClick={() => setRefreshKey((k) => k + 1)} title="Reload Player" className="p-1 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /></button>
          {onClose && <button type="button" onClick={onClose} title="Close Player" className="p-1 text-neutral-400 hover:text-white hover:bg-red-600 rounded-lg transition-colors cursor-pointer border border-neutral-700 hover:border-red-500 focus-visible:ring-2 focus-visible:ring-white focus:outline-none" aria-label="Close Player"><X className="w-3.5 h-3.5" aria-hidden="true" /></button>}
        </div>
      </div>

      {/* Netflix-Style Episode Panel */}
      {type === "tv" && showEpisodePicker && (
        <div className="absolute inset-x-0 top-[45px] bottom-0 z-30 bg-neutral-950/98 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
          {/* Panel Header */}
          <div className="sticky top-0 z-10 bg-neutral-950/98 backdrop-blur-md border-b border-white/10 px-4 md:px-6 py-3 flex items-center justify-between">
            <h3 className="text-white font-bold text-base md:text-xl tracking-tight">Episodes</h3>
            <div className="flex items-center gap-3">
              {/* Season dropdown — Netflix style */}
              <div className="relative" ref={dropdownRef}>
                <button type="button" aria-label="Select season" aria-expanded={showSeasonDropdown} onClick={() => setShowSeasonDropdown((p) => !p)} className="flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 border border-neutral-600 hover:border-neutral-400 text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors cursor-pointer min-w-[165px] justify-between focus-visible:ring-2 focus-visible:ring-white focus:outline-none">
                  <span>{seasonsLoading ? "Loading..." : `Season ${pickerSeason}${currentSeasonInfo ? ` (${currentEpisodeCount} EP)` : ""}`}</span>
                  <ChevronDown className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${showSeasonDropdown ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                {showSeasonDropdown && seasons.length > 0 && (
                  <div className="absolute right-0 top-full mt-1 w-56 bg-neutral-800 border border-neutral-600 rounded-lg shadow-2xl overflow-hidden z-50">
                    {seasons.map((s) => (
                      <button key={s.season_number} type="button" aria-label={s.name || `Season ${s.season_number}`} onClick={() => { setPickerSeason(s.season_number); setShowSeasonDropdown(false); }} className={`w-full text-left px-4 py-3 text-sm flex items-center justify-between transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${pickerSeason === s.season_number ? "bg-white text-black font-bold" : "text-white hover:bg-neutral-700"}`}>
                        <span>{s.name || `Season ${s.season_number}`}</span>
                        <span className={`text-xs ${pickerSeason === s.season_number ? "text-neutral-600" : "text-neutral-400"}`}>{s.episode_count} EP</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button type="button" aria-label="Close episode picker" onClick={() => setShowEpisodePicker(false)} className="p-2 text-neutral-400 hover:text-white bg-neutral-800 hover:bg-neutral-700 rounded-full transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"><X className="w-4 h-4" aria-hidden="true" /></button>
            </div>
          </div>

          {/* Episode list */}
          <div className="px-4 md:px-6 py-4">
            {episodesLoading ? (
              <div className="flex items-center justify-center py-20 gap-3">
                <div className="w-8 h-8 border-2 border-neutral-600 border-t-red-500 rounded-full animate-spin" />
                <span className="text-neutral-400 text-sm">Loading episodes...</span>
              </div>
            ) : episodes.length > 0 ? (
              <div className="space-y-3">
                {episodes.map((ep) => {
                  const isCurrent = season === pickerSeason && episode === ep.episode_number;
                  return (
                    <div
                      key={ep.episode_number}
                      onClick={() => {
                        handleEpisodeChange(ep.episode_number, pickerSeason);
                        setShowEpisodePicker(false);
                      }}
                      className={`flex items-center justify-between gap-4 p-3 md:p-4 rounded-xl cursor-pointer group transition-all duration-200 border ${
                        isCurrent
                          ? "bg-[#25252b] border-red-500/50 shadow-md"
                          : "bg-[#1c1c20]/80 hover:bg-[#25252a] border-neutral-800/80 hover:border-neutral-700/80"
                      }`}
                    >
                      {/* Thumbnail with overlay play */}
                      <div className="relative flex-shrink-0 w-[110px] sm:w-[130px] md:w-[150px] aspect-video rounded-lg overflow-hidden bg-neutral-900 border border-white/5">
                        {ep.still_path ? (
                          <Image
                            src={ep.still_path}
                            alt={ep.name}
                            fill
                            unoptimized
                            quality={75}
                            sizes="150px"
                            className="object-cover group-hover:scale-105 transition-all duration-300"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center bg-neutral-800">
                            <Film className="w-6 h-6 text-neutral-600" />
                          </div>
                        )}
                        {/* Overlay play icon */}
                        <div
                          className={`absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity ${
                            isCurrent ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                          }`}
                        >
                          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-xl">
                            <Play
                              className={`w-4 h-4 fill-current ml-0.5 ${
                                isCurrent ? "text-red-500" : "text-black"
                              }`}
                            />
                          </div>
                        </div>
                        {isCurrent && (
                          <div className="absolute bottom-1 left-1 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                            Playing
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h4
                          className={`font-semibold text-sm md:text-base leading-tight line-clamp-1 transition-colors ${
                            isCurrent ? "text-red-400 font-bold" : "text-white group-hover:text-red-400"
                          }`}
                        >
                          {ep.name || `Episode ${ep.episode_number}`}
                        </h4>
                        <div className="text-xs text-neutral-400 font-medium mt-1 flex items-center gap-2">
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
                        {ep.overview && (
                          <p className="text-neutral-400/90 text-xs mt-1 leading-relaxed line-clamp-2">
                            {ep.overview}
                          </p>
                        )}
                      </div>

                      {/* Right Circular Download Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          alert(`Downloading Season ${pickerSeason} Episode ${ep.episode_number}`);
                        }}
                        title="Download episode"
                        aria-label={`Download Season ${pickerSeason} Episode ${ep.episode_number}`}
                        className="w-9 h-9 rounded-full bg-neutral-800/80 hover:bg-neutral-700 text-neutral-300 hover:text-white flex items-center justify-center border border-neutral-700/60 shrink-0 cursor-pointer transition-colors shadow-sm focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Fallback grid */
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 py-4">
                {Array.from({ length: currentEpisodeCount || 12 }, (_, i) => i + 1).map((epNum) => {
                  const isCurrent = season === pickerSeason && episode === epNum;
                  return (
                    <button key={epNum} type="button" aria-label={`Play Episode ${epNum}`} onClick={() => { handleEpisodeChange(epNum, pickerSeason); setShowEpisodePicker(false); }} className={`group relative p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between h-20 focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${isCurrent ? "bg-red-950/60 border-red-500 text-white" : "bg-neutral-900 hover:bg-neutral-800 border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white"}`}>
                      <div className="flex items-center justify-between w-full">
                        <span className="text-xs font-bold font-mono">EP {epNum}</span>
                        {isCurrent ? <span className="flex items-center gap-1 text-[10px] text-red-400 font-semibold uppercase"><span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" aria-hidden="true" />Playing</span> : <Play className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity" aria-hidden="true" />}
                      </div>
                      <span className="text-[11px] text-neutral-400 group-hover:text-neutral-200 truncate">Episode {epNum}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Dexter: Resurrection Special Status Banner */}
      {isDexterResurrection && (
        <div className="bg-gradient-to-r from-red-950 via-neutral-900 to-neutral-950 px-3 md:px-4 py-2.5 border-b border-red-500/40 flex flex-wrap items-center justify-between gap-2.5 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
            <span className="text-white font-bold tracking-tight">
              Dexter: Resurrection (Premieres Summer 2025)
            </span>
            <span className="text-neutral-400 hidden sm:inline">
              — Official sequel starring Michael C. Hall.
            </span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {trailerId && (
              <button
                type="button"
                onClick={() => {
                  setIsPlayingTrailer((prev) => !prev);
                  showToast(isPlayingTrailer ? "Switched to Stream" : "Playing Official Teaser Trailer");
                }}
                className="flex items-center gap-1.5 bg-red-600 hover:bg-red-500 text-white font-bold px-3 py-1 rounded-md shadow-md shadow-red-600/40 transition-all cursor-pointer focus:outline-none"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>{isPlayingTrailer ? "Episode Stream" : "Play Official Teaser"}</span>
              </button>
            )}
            <a
              href="/movie/dexter?type=tv"
              className="flex items-center gap-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 hover:text-white font-semibold px-3 py-1 rounded-md border border-neutral-700 transition-colors"
            >
              <span>Watch Original Dexter (8 Seasons)</span>
            </a>
          </div>
        </div>
      )}

      {/* Player iframe */}
      <div className="relative w-full aspect-video bg-black">
        <iframe
          ref={iframeRef}
          id="screenscape-player"
          key={`${embedUrl}-${refreshKey}-${selectedServer}`}
          src={embedUrl}
          className="w-full h-full border-0"
          allowFullScreen
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media; accelerometer; gyroscope"
          onLoad={handleIframeLoaded}
        />
      </div>

      {/* Quick Server Switcher & Stream Fallback Bar */}
      <div className="px-3 md:px-4 py-2 bg-neutral-900/95 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-neutral-400 font-medium text-[11px] flex items-center gap-1 mr-1">
            <Server className="w-3 h-3 text-red-500" /> Server:
          </span>
          {STREAM_SERVERS.map((srv) => {
            const isSelected = selectedServer === srv.id;
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => {
                  setSelectedServer(srv.id);
                  showToast(`Switched to ${srv.name}`);
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none ${
                  isSelected
                    ? "bg-red-600 text-white shadow-sm shadow-red-600/40"
                    : "bg-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-700 border border-neutral-700/60"
                }`}
              >
                <span>{srv.name}</span>
                <span className={`text-[9px] ${isSelected ? "text-red-200" : "text-neutral-400"}`}>
                  ({srv.badge})
                </span>
              </button>
            );
          })}
        </div>

        {selectedServer === "screenscape" && (
          <div className="flex items-center gap-1 text-[11px] text-neutral-400">
            <Zap className="w-3 h-3 text-amber-400 shrink-0" />
            <span>Buffering or no source?</span>
            <button
              type="button"
              onClick={() => {
                setSelectedServer("vidlink");
                showToast("Switched to VidLink (Fast HD)");
              }}
              className="text-amber-300 hover:text-amber-200 font-bold underline cursor-pointer ml-0.5 focus:outline-none"
            >
              Switch to VidLink
            </button>
          </div>
        )}
      </div>

      {/* Bottom watch history bar */}
      {watchHistory && Array.isArray(watchHistory) && watchHistory.length > 0 && (
        <div className="px-4 py-2 bg-neutral-900/80 border-t border-white/5 flex items-center justify-between text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Watch History: {watchHistory.length} saved progress record(s) loaded</span>
          </div>
          <span className="text-neutral-500">Ad-Shield Protected</span>
        </div>
      )}
    </div>
  );
}
