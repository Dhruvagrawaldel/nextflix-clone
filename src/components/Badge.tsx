import React from "react";
import { cn } from "@/lib/utils";

export type BadgeType = "new-season" | "new-episode" | "none" | string;

export interface BadgeProps {
  type?: BadgeType;
  showWatchNow?: boolean;
  className?: string;
}

export default function Badge({ type, showWatchNow = false, className }: BadgeProps) {
  if (!type || type === "none") return null;

  const label =
    type === "new-season"
      ? "New season"
      : type === "new-episode"
      ? "New episode"
      : type;

  return (
    <div
      className={cn(
        "inline-flex items-center select-none shadow-md drop-shadow-sm",
        className
      )}
    >
      <span
        className={cn(
          "bg-[#e50914] text-white text-[10px] sm:text-[11px] font-bold px-2 py-0.5 leading-none",
          showWatchNow ? "rounded-l-[4px]" : "rounded-[4px]"
        )}
      >
        {label}
      </span>
      {showWatchNow && (
        <span className="bg-white text-black text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 leading-none rounded-r-[4px]">
          Watch now
        </span>
      )}
    </div>
  );
}

