/**
 * Custom Next.js Image Loader for TMDB (The Movie Database)
 * Maps requested widths to TMDB's pre-sized CDN tiers:
 * - <= 185px -> w185
 * - <= 342px -> w342
 * - <= 500px -> w500
 * - <= 780px -> w780
 * - > 780px  -> original
 *
 * Direct CDN resolution bypasses Vercel Image Optimization completely,
 * preventing Vercel Hobby plan 5,000 monthly transformation overages.
 */

export interface TmdbLoaderProps {
  src: string;
  width: number;
  quality?: number;
}

export function getTmdbSize(width: number): string {
  if (width <= 185) return "w185";
  if (width <= 342) return "w342";
  if (width <= 500) return "w500";
  if (width <= 780) return "w780";
  return "original";
}

export default function tmdbLoader({ src, width }: TmdbLoaderProps): string {
  if (!src) return "";

  // If already a full TMDB URL, extract the path after /t/p/<size>/
  if (src.includes("image.tmdb.org")) {
    const cleanPath = src.replace(/^https?:\/\/image\.tmdb\.org\/t\/p\/[^/]+/, "");
    const size = getTmdbSize(width);
    const normalizedPath = cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;
    return `https://image.tmdb.org/t/p/${size}${normalizedPath}`;
  }

  // If relative path from TMDB (e.g. "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg")
  if (src.startsWith("/")) {
    const size = getTmdbSize(width);
    return `https://image.tmdb.org/t/p/${size}${src}`;
  }

  // Screenscape / Metahub / Unsplash / external images: return unchanged
  return src;
}

