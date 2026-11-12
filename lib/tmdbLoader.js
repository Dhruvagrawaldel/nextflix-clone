/**
 * Custom Next.js Image Loader for TMDB (The Movie Database)
 * Maps requested widths to TMDB's pre-sized CDN tiers:
 * - <= 185px -> w185
 * - <= 342px -> w342
 * - <= 500px -> w500
 * - <= 780px -> w780
 * - > 780px  -> original
 */

function getTmdbSize(width) {
  if (width <= 185) return "w185";
  if (width <= 342) return "w342";
  if (width <= 500) return "w500";
  if (width <= 780) return "w780";
  return "original";
}

function tmdbLoader({ src, width }) {
  if (!src) return "";

  if (src.includes("image.tmdb.org")) {
    const cleanPath = src.replace(/^https?:\/\/image\.tmdb\.org\/t\/p\/[^/]+/, "");
    const size = getTmdbSize(width);
    const normalizedPath = cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;
    return `https://image.tmdb.org/t/p/${size}${normalizedPath}`;
  }

  if (src.startsWith("/")) {
    const size = getTmdbSize(width);
    return `https://image.tmdb.org/t/p/${size}${src}`;
  }

  return src;
}

module.exports = tmdbLoader;
module.exports.default = tmdbLoader;
module.exports.getTmdbSize = getTmdbSize;

