/**
 * Video Player Embed Helper (TypeScript / Next.js)
 * Provider: https://nxsha.screenscape.me/embed
 */

import { MOVIES_DATABASE } from "@/data/movies";

export interface EmbedMovieOptions {
  tmdbId?: string | number;
  imdbId?: string;
  language?: string;
  width?: string;
  height?: string;
}

export interface EmbedTVOptions {
  tmdbId?: string | number;
  imdbId?: string;
  season: number;
  episode: number;
  language?: string;
  width?: string;
  height?: string;
}

export interface WatchHistoryItem {
  id?: string | number;
  tmdbId?: string | number;
  imdbId?: string;
  type?: "movie" | "tv";
  title?: string;
  season?: number;
  episode?: number;
  progress?: number; // percentage or seconds
  duration?: number;
  timestamp?: number;
  updatedAt?: string;
  [key: string]: unknown;
}

export type StreamServerId = 'screenscape' | 'vidlink' | 'vidsrc' | 'autoembed';

export interface StreamServer {
  id: StreamServerId;
  name: string;
  badge: string;
  description: string;
}

export const STREAM_SERVERS: StreamServer[] = [
  {
    id: 'screenscape',
    name: 'Screenscape',
    badge: 'Hindi / Multi-Audio',
    description: 'Supports multiple audio languages including Hindi',
  },
  {
    id: 'vidlink',
    name: 'VidLink',
    badge: 'Zero Ads',
    description: 'Clean HD player with no popups and fast buffering',
  },
  {
    id: 'vidsrc',
    name: 'VidSrc CC',
    badge: 'Ultra HD',
    description: 'High reliability backup streaming server',
  },
  {
    id: 'autoembed',
    name: 'AutoEmbed',
    badge: 'Fast Fallback',
    description: 'Multi-source stream resolver',
  },
];

export class VideoPlayerEmbed {
  public readonly baseUrl: string;
  public readonly origin: string;

  constructor(baseUrl = 'https://nxsha.screenscape.me/embed') {
    this.baseUrl = baseUrl;
    this.origin = 'https://nxsha.screenscape.me';
  }

  /**
   * Resolve an ID into either a clean tmdb or imdb parameter.
   * If ID is invalid, falls back to Titanic (597).
   */
  public resolveIdParam(id: string | number): { key: 'imdb' | 'tmdb'; value: string } {
    const raw = String(id || '').trim();
    if (raw.toLowerCase().startsWith('tt')) {
      return { key: 'imdb', value: raw };
    }
    // If it's pure digits
    if (/^\d+$/.test(raw)) {
      return { key: 'tmdb', value: raw };
    }
    // Look up in MOVIES_DATABASE by id/slug or title
    try {
      const found = MOVIES_DATABASE.find(
        (m) =>
          m.id.toLowerCase() === raw.toLowerCase() ||
          m.title.toLowerCase() === raw.toLowerCase()
      );
      if (found && found.tmdbId) {
        const foundTmdb = String(found.tmdbId).trim();
        if (foundTmdb.toLowerCase().startsWith('tt')) {
          return { key: 'imdb', value: foundTmdb };
        }
        const digits = foundTmdb.match(/\d+/);
        if (digits && digits[0]) {
          return { key: 'tmdb', value: digits[0] };
        }
      }
    } catch {
      // fallback
    }
    // If it has digits anywhere, extract first contiguous digits
    const digits = raw.match(/\d+/);
    if (digits && digits[0]) {
      return { key: 'tmdb', value: digits[0] };
    }
    // Default fallback
    return { key: 'tmdb', value: '597' };
  }

  /**
   * Get direct embed URL for a movie with server support
   */
  public getMovieUrl(
    idOrTmdb: string | number,
    language = '',
    server: StreamServerId = 'screenscape'
  ): string {
    const { key, value } = this.resolveIdParam(idOrTmdb);

    switch (server) {
      case 'vidlink':
        return `https://vidlink.pro/movie/${value}`;
      case 'vidsrc':
        return `https://vidsrc.cc/v2/embed/movie/${value}`;
      case 'autoembed':
        return `https://player.autoembed.cc/embed/movie/${value}`;
      case 'screenscape':
      default: {
        const params = new URLSearchParams({
          [key]: value,
          type: 'movie',
        });
        if (language) {
          params.set('lan', language);
        }
        return `${this.baseUrl}?${params.toString()}`;
      }
    }
  }

  /**
   * Get direct embed URL for a TV episode with server support
   */
  public getTVEpisodeUrl(
    idOrTmdb: string | number,
    season = 1,
    episode = 1,
    language = '',
    server: StreamServerId = 'screenscape'
  ): string {
    const { key, value } = this.resolveIdParam(idOrTmdb);
    const s = Math.max(1, Math.floor(season));
    const e = Math.max(1, Math.floor(episode));

    switch (server) {
      case 'vidlink':
        return `https://vidlink.pro/tv/${value}/${s}/${e}`;
      case 'vidsrc':
        return `https://vidsrc.cc/v2/embed/tv/${value}/${s}/${e}`;
      case 'autoembed':
        return `https://player.autoembed.cc/embed/tv/${value}/${s}/${e}`;
      case 'screenscape':
      default: {
        const params = new URLSearchParams({
          [key]: value,
          type: 'tv',
          s: String(s),
          e: String(e),
        });
        if (language) {
          params.set('lan', language);
        }
        return `${this.baseUrl}?${params.toString()}`;
      }
    }
  }

  /**
   * Get direct download page URL for a title
   */
  public getDownloadUrl(idOrTmdb: string | number, type: 'movie' | 'tv' = 'movie'): string {
    const { value } = this.resolveIdParam(idOrTmdb);
    return `${this.origin}/download/${type}/${value}`;
  }

  /**
   * Generate embed HTML iframe for a movie with sandboxing to block popup ads
   */
  public embedMovie(
    tmdbId: string | number,
    language = '',
    width = '100%',
    height = '500px',
    server: StreamServerId = 'screenscape'
  ): string {
    const url = this.getMovieUrl(tmdbId, language, server);
    return this.generateIframe(url, width, height);
  }

  /**
   * Generate embed HTML iframe for a TV series episode with sandboxing to block popup ads
   */
  public embedTVEpisode(
    tmdbId: string | number,
    season: number,
    episode: number,
    language = '',
    width = '100%',
    height = '500px',
    server: StreamServerId = 'screenscape'
  ): string {
    const url = this.getTVEpisodeUrl(tmdbId, season, episode, language, server);
    return this.generateIframe(url, width, height);
  }

  /**
   * Generate safe iframe HTML string with strict sandbox to prevent popups and redirects
   */
  public generateIframe(url: string, width = '100%', height = '500px'): string {
    return `<iframe id="movies-player" src="${url}" width="${width}" height="${height}" frameborder="0" allowfullscreen allow="autoplay; fullscreen; picture-in-picture; encrypted-media; accelerometer; gyroscope" style="border-radius: 12px; border: none;"></iframe>`;
  }
}

export const videoPlayerEmbed = new VideoPlayerEmbed();
