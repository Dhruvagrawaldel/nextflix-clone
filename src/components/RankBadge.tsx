import React from "react";
import { cn } from "@/lib/utils";

export interface RankBadgeProps {
  rank: number;
  className?: string;
}

export default function RankBadge({ rank, className }: RankBadgeProps) {
  return (
    <div
      className={cn(
        "absolute top-0 left-0 z-20 bg-[#e50914] text-white",
        "flex flex-col items-center justify-center",
        "px-2.5 py-1 rounded-br-[10px] shadow-md select-none",
        className
      )}
    >
      <span className="text-[9px] font-black tracking-widest leading-none uppercase text-white/90">
        TOP
      </span>
      <span className="text-[17px] font-black leading-none mt-0.5 tracking-tight">
        {rank}
      </span>
    </div>
  );
}

