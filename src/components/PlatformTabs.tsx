"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type PlatformId =
  | "netflix"
  | "prime"
  | "max"
  | "disney"
  | "apple"
  | "paramount"
  | "hulu";

export interface PlatformConfig {
  id: PlatformId;
  name: string;
  logo: React.ReactNode;
  bgColor: string;
}

export const PLATFORMS_LIST: PlatformConfig[] = [
  {
    id: "netflix",
    name: "Netflix",
    bgColor: "bg-black",
    logo: (
      <svg viewBox="0 0 32 32" className="w-6 h-6 fill-current text-[#e50914]">
        <path d="M7 3v26h4.5V13.8L18.5 29H23V3h-4.5v15.2L11.5 3H7z" />
      </svg>
    ),
  },
  {
    id: "prime",
    name: "Prime Video",
    bgColor: "bg-[#0f172a]",
    logo: (
      <div className="flex flex-col items-center justify-center leading-none text-[#00A8E1]">
        <span className="text-[10px] font-black tracking-tight lowercase">prime</span>
        <span className="text-[9px] font-bold tracking-tight lowercase -mt-0.5">video</span>
        <svg viewBox="0 0 24 6" className="w-5 h-1.5 fill-current text-[#00A8E1] mt-0.5">
          <path d="M0 2c7 4 17 4 24 0-4 3-13 4-24 0z" />
        </svg>
      </div>
    ),
  },
  {
    id: "max",
    name: "Max",
    bgColor: "bg-[#110e20]",
    logo: (
      <div className="flex flex-col items-center justify-center leading-none">
        <span className="text-[9px] font-black tracking-widest uppercase text-white/70">HBO</span>
        <span className="text-[12px] font-black tracking-tighter lowercase text-white">max</span>
      </div>
    ),
  },
  {
    id: "disney",
    name: "Disney+",
    bgColor: "bg-[#0b1437]",
    logo: (
      <div className="flex items-center justify-center leading-none font-serif text-white">
        <span className="text-[11px] font-extrabold italic tracking-tight">Disney</span>
        <span className="text-[13px] font-black text-sky-400 ml-0.5">+</span>
      </div>
    ),
  },
  {
    id: "apple",
    name: "Apple TV",
    bgColor: "bg-[#18181b]",
    logo: (
      <div className="flex items-center justify-center gap-0.5 text-white">
        <svg viewBox="0 0 170 170" className="w-3.5 h-3.5 fill-current">
          <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.08-7.71-7.96-12.03-14.64-5.9-9.14-10.46-19.46-13.68-30.98-3.22-11.52-4.83-22.3-4.83-32.35 0-14.62 3.73-26.68 11.19-36.19 7.46-9.5 16.71-14.35 27.76-14.54 4.8.12 10.15 1.34 16.05 3.68 5.9 2.34 9.68 3.59 11.34 3.76 1.31-.22 5.37-1.55 12.19-3.99 6.82-2.44 12.35-3.53 16.59-3.26 12.75.98 22.84 5.76 30.27 14.34-11.1 6.74-16.54 16.09-16.32 28.05.22 9.57 3.92 17.61 11.1 24.13 4.25 3.8 9.04 6.63 14.37 8.48-2.18 6.53-4.79 13.06-7.83 19.59zM119.22 33.15c0-7.18 2.62-13.92 7.84-20.21 5.23-6.3 11.64-10.55 19.25-12.74.22 1.3.33 2.5.33 3.59 0 7.07-2.67 14.03-8.02 20.89-5.35 6.85-11.8 11.1-19.34 12.74-.06-1.42-.06-2.84-.06-4.27z" />
        </svg>
        <span className="text-[11px] font-bold tracking-tight">tv</span>
      </div>
    ),
  },
  {
    id: "paramount",
    name: "Paramount+",
    bgColor: "bg-[#0c2340]",
    logo: (
      <div className="flex flex-col items-center justify-center leading-none text-white">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-sky-400">
          <path d="M12 2L3 21h18L12 2zm0 4l6 13H6l6-13z" />
        </svg>
        <span className="text-[8px] font-bold text-white uppercase -mt-0.5">Paramount+</span>
      </div>
    ),
  },
  {
    id: "hulu",
    name: "Hulu",
    bgColor: "bg-[#062013]",
    logo: (
      <span className="text-[14px] font-black text-[#1ce783] tracking-tighter lowercase font-mono">
        hulu
      </span>
    ),
  },
];

export interface PlatformTabsProps {
  selectedId: PlatformId;
  onSelect: (id: PlatformId) => void;
  className?: string;
}

export default function PlatformTabs({
  selectedId,
  onSelect,
  className,
}: PlatformTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Streaming Platforms"
      className={cn(
        "flex items-center gap-2 overflow-x-auto scrollbar-none py-1 px-0.5",
        className
      )}
    >
      {PLATFORMS_LIST.map((platform) => {
        const isSelected = platform.id === selectedId;

        return (
          <button
            key={platform.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-label={`Select ${platform.name} platform`}
            tabIndex={0}
            onClick={() => onSelect(platform.id)}
            className={cn(
              "relative flex-shrink-0 w-13 h-13 md:w-[60px] md:h-[60px] rounded-xl cursor-pointer",
              "flex items-center justify-center transition-all duration-200 select-none shadow-md focus-visible:ring-2 focus-visible:ring-white focus:outline-none",
              platform.bgColor,
              isSelected
                ? "ring-2 ring-white border-2 border-white scale-105 z-10 opacity-100"
                : "border border-white/10 opacity-70 hover:opacity-100 hover:scale-102 hover:border-white/30"
            )}
          >
            {platform.logo}
          </button>
        );
      })}
    </div>
  );
}

