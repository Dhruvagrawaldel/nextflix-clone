"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={cn(
        "fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full",
        "bg-[#1c1c1e]/90 hover:bg-[#2c2c2e] backdrop-blur-md",
        "border border-white/15 hover:border-white/40 text-white",
        "flex items-center justify-center shadow-2xl transition-all duration-300",
        "hover:scale-110 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      )}
    >
      <ArrowUp className="w-5 h-5 text-white stroke-[2.2]" aria-hidden="true" />
    </button>
  );
}

