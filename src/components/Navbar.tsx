"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, Settings, X, Check, Volume2, Shield, Tv, Sparkles } from "lucide-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "TV Shows", href: "/tv" },
  { name: "Movies", href: "/movies" },
  { name: "Anime", href: "/anime" },
  { name: "Animation", href: "/animation" },
  { name: "Asian Drama", href: "/asian-drama" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [adsEnabled, setAdsEnabled] = useState(true);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Settings preferences
  const [selectedQuality, setSelectedQuality] = useState("Auto (4K Ultra HD)");
  const [defaultServer, setDefaultServer] = useState("Screenscape (Hindi / Multi-Audio)");
  const [audioPref, setAudioPref] = useState("Original (English)");

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 30);
  });

  // Sync Ads state with localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("nextflix_ads_enabled") ?? localStorage.getItem("nippleflix_ads_enabled");
      if (stored !== null) {
        setAdsEnabled(stored === "true");
      }
    } catch {
      // localStorage may fail in private mode
    }
  }, []);

  const handleToggleAds = () => {
    const nextState = !adsEnabled;
    setAdsEnabled(nextState);
    try {
      localStorage.setItem("nextflix_ads_enabled", String(nextState));
    } catch {}

    // Dispatch global event for player or embeds
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("nextflix-ads-toggled", {
          detail: { enabled: nextState },
        })
      );
    }

    setToastMessage(nextState ? "Ads enabled (Support creator)" : "Ad-block mode enabled (Zero ads)");
    setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const isCurrentActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchModal(false);
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-[#0b0b0d]/95 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/80"
            : "bg-gradient-to-b from-black/95 via-black/60 to-transparent"
        )}
      >
        {/* Main Header Row */}
        <div className="px-3 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 flex items-center justify-between gap-2 sm:gap-4">
          {/* LEFT: 3D Ribbon 'N' Logo + NEXTFLIX Brand Text */}
          <Link
            href="/"
            aria-label="NextFlix Home"
            className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 group select-none focus-visible:ring-2 focus-visible:ring-white focus:outline-none rounded"
          >
            {/* Netflix-style 3D Folded Ribbon 'N' SVG */}
            <div className="relative w-5 h-6 sm:w-6 sm:h-7 md:w-7 md:h-8 shrink-0 transition-transform duration-200 group-hover:scale-105">
              <svg
                viewBox="0 0 24 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-[0_2px_8px_rgba(229,9,20,0.6)]"
              >
                <defs>
                  <linearGradient
                    id="ribbon-diagonal"
                    x1="0"
                    y1="0"
                    x2="24"
                    y2="32"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#E50914" />
                    <stop offset="50%" stopColor="#D8000C" />
                    <stop offset="100%" stopColor="#990008" />
                  </linearGradient>

                  <linearGradient
                    id="ribbon-left"
                    x1="0"
                    y1="0"
                    x2="8"
                    y2="32"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#B81D24" />
                    <stop offset="100%" stopColor="#830007" />
                  </linearGradient>

                  <linearGradient
                    id="ribbon-right"
                    x1="16"
                    y1="0"
                    x2="24"
                    y2="32"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#E50914" />
                    <stop offset="100%" stopColor="#B81D24" />
                  </linearGradient>

                  <filter
                    id="ribbon-shadow"
                    x="-3"
                    y="-2"
                    width="30"
                    height="36"
                    filterUnits="userSpaceOnUse"
                  >
                    <feDropShadow
                      dx="-1.2"
                      dy="0"
                      stdDeviation="1.5"
                      floodColor="#000000"
                      floodOpacity="0.75"
                    />
                  </filter>
                </defs>

                <rect x="0" y="0" width="8" height="32" rx="0.5" fill="url(#ribbon-left)" />
                <rect x="16" y="0" width="8" height="32" rx="0.5" fill="url(#ribbon-right)" />
                <path
                  d="M0 0H8L24 32H16L0 0Z"
                  fill="url(#ribbon-diagonal)"
                  filter="url(#ribbon-shadow)"
                />
              </svg>
            </div>

            {/* Bold Red Logo Title */}
            <span className="text-[#E50914] font-black tracking-wider text-lg sm:text-xl md:text-2xl transition-all duration-200 group-hover:drop-shadow-[0_0_12px_rgba(229,9,20,0.8)]">
              NEXTFLIX
            </span>
          </Link>

          {/* DESKTOP CENTER: Floating Capsule Pill Navigation (Hidden on <lg, visible on lg+) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center overflow-x-auto scrollbar-hide py-0.5"
          >
            <div className="relative flex items-center bg-[#151518]/90 border border-white/10 rounded-full p-1 shadow-lg shadow-black/40 backdrop-blur-md">
              {NAV_ITEMS.map((item) => {
                const active = isCurrentActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "relative px-4 md:px-5 py-1.5 rounded-full text-xs md:text-sm font-semibold transition-colors duration-200 select-none whitespace-nowrap",
                      active
                        ? "text-black"
                        : "text-neutral-300 hover:text-white"
                    )}
                  >
                    {active && (
                      <motion.div
                        layoutId="navbar-active-pill"
                        className="absolute inset-0 bg-white rounded-full shadow-md z-0"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 35,
                        }}
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* RIGHT: Floating Capsule Pill (Search + Settings + Separator + Ads Toggle) */}
          <div className="shrink-0 flex items-center">
            <div className="flex items-center gap-2 sm:gap-3 bg-[#151518]/90 border border-white/10 rounded-full px-2.5 sm:px-3.5 py-1.5 shadow-lg shadow-black/40 backdrop-blur-md">
            {/* Search Icon */}
            <button
              type="button"
              onClick={() => setShowSearchModal(true)}
              aria-label="Search movies and series"
              className="text-neutral-300 hover:text-white transition-colors cursor-pointer p-0.5 focus-visible:ring-2 focus-visible:ring-white focus:outline-none rounded"
            >
              <Search className="w-4 h-4 md:w-4.5 md:h-4.5" aria-hidden="true" />
            </button>

            {/* Settings Gear Icon */}
            <button
              type="button"
              onClick={() => setShowSettingsModal(true)}
              aria-label="Streaming settings"
              className="text-neutral-300 hover:text-white transition-transform hover:rotate-45 duration-300 cursor-pointer p-0.5 focus-visible:ring-2 focus-visible:ring-white focus:outline-none rounded"
            >
              <Settings className="w-4 h-4 md:w-4.5 md:h-4.5" aria-hidden="true" />
            </button>

            {/* Thin Vertical Divider */}
            <div className="w-[1px] h-3.5 sm:h-4 bg-neutral-700/80" />

            {/* Ads Label + Switch Pill */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-xs font-semibold text-neutral-300 select-none hidden sm:inline">
                Ads
              </span>
              <button
                type="button"
                onClick={handleToggleAds}
                role="switch"
                aria-checked={adsEnabled}
                aria-label={`Advertisements are currently ${adsEnabled ? "enabled" : "blocked"}. Click to toggle.`}
                className="relative flex items-center h-6 w-12 sm:w-[50px] rounded-full border border-neutral-700/90 bg-[#222226] px-1 cursor-pointer transition-colors duration-200 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {adsEnabled ? (
                  <>
                    <span className="text-[9px] font-extrabold text-neutral-200 ml-0.5 select-none tracking-tight">
                      ON
                    </span>
                    <motion.div
                      layout
                      transition={{
                        type: "spring",
                        stiffness: 550,
                        damping: 32,
                      }}
                      className="w-4 h-4 rounded-full bg-white shadow-sm ml-auto shrink-0"
                    />
                  </>
                ) : (
                  <>
                    <motion.div
                      layout
                      transition={{
                        type: "spring",
                        stiffness: 550,
                        damping: 32,
                      }}
                      className="w-4 h-4 rounded-full bg-neutral-400 shadow-sm mr-auto shrink-0"
                    />
                    <span className="text-[9px] font-extrabold text-neutral-400 mr-0.5 select-none tracking-tight">
                      OFF
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
        </div>

        {/* MOBILE / TABLET NAVIGATION CAPSULE (Visible on <lg screens) */}
        <div className="lg:hidden flex items-center justify-center px-2 pb-2.5 overflow-x-auto scrollbar-hide">
          <div className="flex items-center bg-[#151518]/90 border border-white/10 rounded-full p-1 shadow-md backdrop-blur-md overflow-x-auto scrollbar-hide">
            {NAV_ITEMS.map((item) => {
              const active = isCurrentActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "relative px-3 sm:px-4 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors",
                    active
                      ? "bg-white text-black shadow-sm"
                      : "text-neutral-300 hover:text-white"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      </motion.header>

      {/* Interactive Toast Notification for Ads Switch */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 right-4 z-50 bg-neutral-900/95 border border-neutral-700/80 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-2xl backdrop-blur-md flex items-center gap-2"
          >
            <Shield className={cn("w-3.5 h-3.5", adsEnabled ? "text-neutral-400" : "text-emerald-400")} />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* QUICK SEARCH MODAL */}
      <AnimatePresence>
        {showSearchModal && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="w-full max-w-xl bg-neutral-900 border border-neutral-700 rounded-2xl shadow-2xl overflow-hidden p-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2 text-white font-semibold text-sm">
                  <Search className="w-4 h-4 text-[#E50914]" aria-hidden="true" />
                  <span>Search Titles, Series &amp; Anime</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSearchModal(false)}
                  aria-label="Close search modal"
                  className="text-neutral-400 hover:text-white p-1 rounded-lg focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleQuickSearchSubmit} className="mt-4">
                <div className="relative">
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search by title, genre, director or actor..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-700 text-white placeholder-neutral-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                  <button
                    type="submit"
                    aria-label="Submit search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#E50914] hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-colors focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                  >
                    Search
                  </button>
                </div>
              </form>

              {/* Quick Category Suggestions */}
              <div className="mt-4 pt-3 border-t border-neutral-800 flex items-center gap-2 overflow-x-auto scrollbar-hide">
                <span className="text-[11px] text-neutral-400 font-medium shrink-0">Popular:</span>
                {["Anime Hits", "Blockbusters", "K-Drama", "Avengers", "Top 10"].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setShowSearchModal(false);
                      router.push(`/search?q=${encodeURIComponent(tag)}`);
                    }}
                    aria-label={`Search for ${tag}`}
                    className="px-2.5 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white rounded-full text-xs shrink-0 transition-colors focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* STREAMING SETTINGS MODAL */}
      <AnimatePresence>
        {showSettingsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-neutral-900 border border-neutral-700 rounded-2xl shadow-2xl p-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-neutral-800 rounded-lg text-white">
                    <Settings className="w-4 h-4 text-[#E50914]" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-white text-base">Playback &amp; Site Settings</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(false)}
                  aria-label="Close settings modal"
                  className="text-neutral-400 hover:text-white p-1 rounded-lg focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-4 mt-4 text-sm">
                {/* Default Server */}
                <div>
                  <label className="text-xs text-neutral-400 font-medium flex items-center gap-1.5 mb-1.5">
                    <Tv className="w-3.5 h-3.5 text-[#E50914]" />
                    Default Streaming Server
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: "Screenscape (Hindi / Multi-Audio)", desc: "Multi-Audio & Hindi" },
                      { id: "VidLink (Zero Ads)", desc: "Ad-free & Instant" },
                      { id: "AutoEmbed (Fast)", desc: "Ultra low buffer" },
                      { id: "VidSrc (Global)", desc: "Full catalog" },
                    ].map((server) => (
                      <button
                        key={server.id}
                        type="button"
                        aria-pressed={defaultServer === server.id}
                        aria-label={`Select ${server.id} streaming server`}
                        onClick={() => setDefaultServer(server.id)}
                        className={cn(
                          "p-2.5 rounded-xl border text-left transition-all focus-visible:ring-2 focus-visible:ring-white focus:outline-none",
                          defaultServer === server.id
                            ? "bg-[#E50914]/15 border-[#E50914] text-white"
                            : "bg-neutral-800/60 border-neutral-700/60 text-neutral-300 hover:bg-neutral-800"
                        )}
                      >
                        <div className="font-semibold text-xs flex items-center justify-between">
                          <span>{server.id.split(" ")[0]}</span>
                          {defaultServer === server.id && <Check className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />}
                        </div>
                        <div className="text-[10px] text-neutral-400 mt-0.5">{server.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Video Quality Preference */}
                <div>
                  <label className="text-xs text-neutral-400 font-medium flex items-center gap-1.5 mb-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />
                    Video Quality
                  </label>
                  <div className="flex gap-2">
                    {["Auto (4K Ultra HD)", "1080p FHD", "720p HD"].map((quality) => (
                      <button
                        key={quality}
                        type="button"
                        aria-pressed={selectedQuality === quality}
                        aria-label={`Select ${quality} video quality`}
                        onClick={() => setSelectedQuality(quality)}
                        className={cn(
                          "flex-1 py-2 px-2 rounded-xl text-xs font-semibold border transition-all text-center focus-visible:ring-2 focus-visible:ring-white focus:outline-none",
                          selectedQuality === quality
                            ? "bg-white text-black border-white"
                            : "bg-neutral-800/60 border-neutral-700 text-neutral-300 hover:bg-neutral-800"
                        )}
                      >
                        {quality.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Audio Language Preference */}
                <div>
                  <label className="text-xs text-neutral-400 font-medium flex items-center gap-1.5 mb-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />
                    Preferred Audio
                  </label>
                  <div className="flex gap-2">
                    {["Original (English)", "Hindi Dubbed", "Japanese (Anime)"].map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        aria-pressed={audioPref === lang}
                        aria-label={`Select ${lang} audio`}
                        onClick={() => setAudioPref(lang)}
                        className={cn(
                          "flex-1 py-2 px-2 rounded-xl text-xs font-semibold border transition-all text-center focus-visible:ring-2 focus-visible:ring-white focus:outline-none",
                          audioPref === lang
                            ? "bg-white text-black border-white"
                            : "bg-neutral-800/60 border-neutral-700 text-neutral-300 hover:bg-neutral-800"
                        )}
                      >
                        {lang.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ads Status Row */}
                <div className="pt-2 border-t border-neutral-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className={cn("w-4 h-4", adsEnabled ? "text-neutral-400" : "text-emerald-400")} aria-hidden="true" />
                    <div>
                      <div className="text-xs font-bold text-white">
                        Ad-Blocking Engine
                      </div>
                      <div className="text-[11px] text-neutral-400">
                        {adsEnabled ? "Standard Ads Allowed" : "Ad-block mode enabled"}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleToggleAds}
                    aria-label={adsEnabled ? "Turn Off Ads" : "Enable Ads"}
                    className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg text-xs font-semibold focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                  >
                    {adsEnabled ? "Turn Off Ads" : "Enable Ads"}
                  </button>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-neutral-800 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(false)}
                  aria-label="Save and close settings"
                  className="px-5 py-2 bg-[#E50914] hover:bg-red-700 text-white font-bold rounded-xl text-xs transition-colors focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
                >
                  Save &amp; Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
