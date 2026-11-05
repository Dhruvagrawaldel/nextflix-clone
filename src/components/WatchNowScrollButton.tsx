"use client";

import { Play } from "lucide-react";

interface WatchNowScrollButtonProps {
  targetId: string;
}

export default function WatchNowScrollButton({ targetId }: WatchNowScrollButtonProps) {
  const handleClick = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Scroll to player to watch now"
      className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-lg shadow-xl shadow-red-600/40 hover:scale-105 active:scale-95 transition-all font-bold cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
    >
      <Play className="w-5 h-5 fill-current" aria-hidden="true" />
      Watch Now
    </button>
  );
}
