"use client";

import React, { useState, useEffect } from "react";
import { Play } from "lucide-react";
import VideoPlayerEmbedComponent from "./VideoPlayerEmbed";

interface MoviePlayerModalProps {
  movieId?: string | number;
  tmdbId?: string | number;
  src?: string;
  title?: string;
  type?: "movie" | "tv";
  initialSeason?: number;
  initialEpisode?: number;
  initialLanguage?: string;
  buttonClassName?: string;
  buttonText?: string;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
  showButton?: boolean;
}

export default function MoviePlayerModal({
  movieId,
  tmdbId,
  src,
  title,
  type = "movie",
  initialSeason = 1,
  initialEpisode = 1,
  initialLanguage = "",
  buttonClassName,
  buttonText = "Watch Now",
  isOpen: controlledIsOpen,
  onOpenChange,
  children,
  showButton,
}: MoviePlayerModalProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);

  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  // Prevent background page scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      const origOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = origOverflow;
      };
    }
  }, [isOpen]);

  const setOpen = (open: boolean) => {
    if (isControlled) {
      onOpenChange?.(open);
    } else {
      setInternalIsOpen(open);
    }
  };

  const shouldRenderButton = showButton !== undefined ? showButton : !isControlled;

  return (
    <>
      {children ? (
        <div onClick={() => setOpen(true)} className="contents">
          {children}
        </div>
      ) : shouldRenderButton ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={title ? `${buttonText} - ${title}` : buttonText}
          className={`${
            buttonClassName ||
            "flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 md:px-8 md:py-3 rounded-lg shadow-lg shadow-red-600/30 transition-all transform hover:scale-105 active:scale-95 font-bold text-sm md:text-base cursor-pointer"
          } focus-visible:ring-2 focus-visible:ring-white focus:outline-none`}
        >
          <Play className="w-5 h-5 fill-current" aria-hidden="true" />
          {buttonText}
        </button>
      ) : null}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-8 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="relative w-full max-w-5xl bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
            <VideoPlayerEmbedComponent
              movieId={movieId}
              tmdbId={tmdbId}
              src={src}
              type={type}
              title={title}
              initialSeason={initialSeason}
              initialEpisode={initialEpisode}
              initialLanguage={initialLanguage}
              onClose={() => setOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
