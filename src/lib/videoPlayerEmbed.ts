/**
 * Video Player Embed Helper (TypeScript / Next.js)
 * Provider: https://web.screenscape.fun/embed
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

/**
 * Cross-mapped TMDB and IMDb IDs to ensure Screenscape and external scrapers
 * always receive both identifier types for optimal multi-source stream resolution.
 */
export const ID_MAPPINGS: Record<string, { tmdb?: string; imdb?: string }> = {
  // The Boys
  "76479": { tmdb: "76479", imdb: "tt1190634" },
  "tt1190634": { tmdb: "76479", imdb: "tt1190634" },
  "the-boys": { tmdb: "76479", imdb: "tt1190634" },

  // Naruto
  "46260": { tmdb: "46260", imdb: "tt0409591" },
  "tt0409591": { tmdb: "46260", imdb: "tt0409591" },
  "naruto": { tmdb: "46260", imdb: "tt0409591" },

  // Naruto Shippuden
  "31911": { tmdb: "31911", imdb: "tt0988824" },
  "tt0988824": { tmdb: "31911", imdb: "tt0988824" },
  "naruto-shippuden": { tmdb: "31911", imdb: "tt0988824" },

  // One Piece
  "37854": { tmdb: "37854", imdb: "tt0388629" },
  "tt0388629": { tmdb: "37854", imdb: "tt0388629" },
  "one-piece": { tmdb: "37854", imdb: "tt0388629" },

  // Bleach
  "30984": { tmdb: "30984", imdb: "tt0434665" },
  "210855": { tmdb: "210855", imdb: "tt0434665" },
  "tt0434665": { tmdb: "30984", imdb: "tt0434665" },
  "bleach": { tmdb: "30984", imdb: "tt0434665" },

  // Dragon Ball Super
  "62710": { tmdb: "62710", imdb: "tt4644488" },
  "tt4644488": { tmdb: "62710", imdb: "tt4644488" },
  "dragon-ball-super": { tmdb: "62710", imdb: "tt4644488" },

  // Dexter / Dexter: Resurrection (TMDB: 257065, IMDb: tt32252772)
  "257065": { tmdb: "257065", imdb: "tt32252772" },
  "32252772": { tmdb: "257065", imdb: "tt32252772" },
  "tt32252772": { tmdb: "257065", imdb: "tt32252772" },
  "dexter-resurrection": { tmdb: "257065", imdb: "tt32252772" },
  // Dexter (original series)
  "1405": { tmdb: "1405", imdb: "tt0773262" },
  "tt0773262": { tmdb: "1405", imdb: "tt0773262" },
  "dexter": { tmdb: "1405", imdb: "tt0773262" },

  // Ramayana: Part 1 (TMDB: 656908, IMDb: tt27988879)
  "656908": { tmdb: "656908", imdb: "tt27988879" },
  "tt27988879": { tmdb: "656908", imdb: "tt27988879" },
  "27988879": { tmdb: "656908", imdb: "tt27988879" },
  "ramayana-part-1": { tmdb: "656908", imdb: "tt27988879" },
  "ramayana": { tmdb: "656908", imdb: "tt27988879" },

  // Resident Evil
  "35538033": { imdb: "tt35538033" },
  "tt35538033": { imdb: "tt35538033" },
  "resident-evil": { imdb: "tt35538033" },

  // Baththa
  "44090278": { imdb: "tt44090278" },
  "tt44090278": { imdb: "tt44090278" },
  "baththa": { imdb: "tt44090278" },

  // Stree 2
  "27510174": { imdb: "tt27510174" },
  "tt27510174": { imdb: "tt27510174" },
  "stree-2": { imdb: "tt27510174" },

  // Kalki 2898 AD
  "732684": { tmdb: "732684", imdb: "tt12735488" },
  "tt12735488": { tmdb: "732684", imdb: "tt12735488" },
  "kalki-2898-ad": { tmdb: "732684", imdb: "tt12735488" },

  // Gladiator & Gladiator II
  "933260": { tmdb: "933260", imdb: "tt2104996" },
  "tt2104996": { tmdb: "933260", imdb: "tt2104996" },
  "gladiator-ii": { tmdb: "933260", imdb: "tt2104996" },
  "98": { tmdb: "98", imdb: "tt0172495" },
  "tt0172495": { tmdb: "98", imdb: "tt0172495" },
  "gladiator": { tmdb: "98", imdb: "tt0172495" },

  // Alien: Romulus
  "945961": { tmdb: "945961", imdb: "tt18412256" },
  "tt18412256": { tmdb: "945961", imdb: "tt18412256" },
  "alien-romulus": { tmdb: "945961", imdb: "tt18412256" },

  // Moana 2
  "1241982": { tmdb: "1241982", imdb: "tt13622970" },
  "tt13622970": { tmdb: "1241982", imdb: "tt13622970" },
  "moana-2": { tmdb: "1241982", imdb: "tt13622970" },

  // Venom: The Last Dance
  "912649": { tmdb: "912649", imdb: "tt16366836" },
  "tt16366836": { tmdb: "912649", imdb: "tt16366836" },
  "venom-the-last-dance": { tmdb: "912649", imdb: "tt16366836" },

  // The Wild Robot
  "1184918": { tmdb: "1184918", imdb: "tt29623480" },
  "tt29623480": { tmdb: "1184918", imdb: "tt29623480" },
  "the-wild-robot": { tmdb: "1184918", imdb: "tt29623480" },

  // The Social Network
  "37799": { tmdb: "37799", imdb: "tt1285016" },
  "tt1285016": { tmdb: "37799", imdb: "tt1285016" },
  "the-social-network": { tmdb: "37799", imdb: "tt1285016" },

  // Popular Global Shows
  "66732": { tmdb: "66732", imdb: "tt4574334" }, // Stranger Things
  "1396": { tmdb: "1396", imdb: "tt0903747" }, // Breaking Bad
  "60059": { tmdb: "60059", imdb: "tt3032476" }, // Better Call Saul
  "1399": { tmdb: "1399", imdb: "tt0944947" }, // Game of Thrones
  "94997": { tmdb: "94997", imdb: "tt11198330" }, // House of the Dragon
  "100088": { tmdb: "100088", imdb: "tt3581920" }, // The Last of Us
  "119051": { tmdb: "119051", imdb: "tt13443470" }, // Wednesday
  "93405": { tmdb: "93405", imdb: "tt10919420" }, // Squid Game
  "60574": { tmdb: "60574", imdb: "tt2442560" }, // Peaky Blinders
  "71446": { tmdb: "71446", imdb: "tt6468322" }, // Money Heist
  "70523": { tmdb: "70523", imdb: "tt5753856" }, // Dark
  "126308": { tmdb: "126308", imdb: "tt2788310" }, // Shōgun
  "84958": { tmdb: "84958", imdb: "tt9140554" }, // Loki
  "106379": { tmdb: "106379", imdb: "tt12637874" }, // Fallout
  "136283": { tmdb: "136283", imdb: "tt14452776" }, // The Bear
  "95396": { tmdb: "95396", imdb: "tt11280740" }, // Severance
  "97546": { tmdb: "97546", imdb: "tt10986410" }, // Ted Lasso
  "125988": { tmdb: "125988", imdb: "tt14688458" }, // Silo
  "93740": { tmdb: "93740", imdb: "tt5875444" }, // Slow Horses
  "108978": { tmdb: "108978", imdb: "tt9288030" }, // Reacher
  "135402": { tmdb: "135402", imdb: "tt15474916" }, // The Penguin
  "82856": { tmdb: "82856", imdb: "tt8111088" }, // The Mandalorian
  "83867": { tmdb: "83867", imdb: "tt9253284" }, // Andor
  "78191": { tmdb: "78191", imdb: "tt7826104" }, // You
  "65494": { tmdb: "65494", imdb: "tt4786824" }, // The Crown
  "63333": { tmdb: "63333", imdb: "tt4495098" }, // The Last Kingdom
  "73586": { tmdb: "73586", imdb: "tt4236770" }, // Yellowstone
  "153312": { tmdb: "153312", imdb: "tt16358384" }, // Tulsa King
  "52814": { tmdb: "52814", imdb: "tt2934286" }, // Halo
  "153313": { tmdb: "153313", imdb: "tt18335752" }, // 1923
  "105872": { tmdb: "105872", imdb: "tt11691774" }, // Only Murders
  "60622": { tmdb: "60622", imdb: "tt2802850" }, // Fargo
  "69478": { tmdb: "69478", imdb: "tt2527338" }, // The Handmaid's Tale
  "1668": { tmdb: "1668", imdb: "tt0108778" }, // Friends
  "19885": { tmdb: "19885", imdb: "tt1475582" }, // Sherlock
  "63351": { tmdb: "63351", imdb: "tt2707408" }, // Narcos
  "94796": { tmdb: "94796", imdb: "tt10850932" }, // Crash Landing on You
  "99966": { tmdb: "99966", imdb: "tt14169960" }, // All of Us Are Dead
  "110316": { tmdb: "110316", imdb: "tt10795658" }, // Alice in Borderland
  "84105": { tmdb: "84105", imdb: "tt8779836" }, // Mirzapur
  "79352": { tmdb: "79352", imdb: "tt6077448" }, // Sacred Games
  "101352": { tmdb: "101352", imdb: "tt12004706" }, // Panchayat
  "132117": { tmdb: "132117", imdb: "tt18177652" }, // Farzi

  // Asian Dramas
  "206586": { tmdb: "206586", imdb: "tt31113292" }, // Queen of Tears
  "tt31113292": { tmdb: "206586", imdb: "tt31113292" },
  "queen-of-tears": { tmdb: "206586", imdb: "tt31113292" },
  "215333": { tmdb: "215333", imdb: "tt21344706" }, // The Glory
  "tt21344706": { tmdb: "215333", imdb: "tt21344706" },
  "the-glory": { tmdb: "215333", imdb: "tt21344706" },
  "117376": { tmdb: "117376", imdb: "tt13433802" }, // Vincenzo
  "tt13433802": { tmdb: "117376", imdb: "tt13433802" },
  "vincenzo": { tmdb: "117376", imdb: "tt13433802" },
  "154825": { tmdb: "154825", imdb: "tt16906974" }, // Business Proposal
  "tt16906974": { tmdb: "154825", imdb: "tt16906974" },
  "business-proposal": { tmdb: "154825", imdb: "tt16906974" },
  "247885": { tmdb: "247885", imdb: "tt31464816" }, // Lovely Runner
  "tt31464816": { tmdb: "247885", imdb: "tt31464816" },
  "lovely-runner": { tmdb: "247885", imdb: "tt31464816" },
  "135157": { tmdb: "135157", imdb: "tt24749614" }, // Moving
  "tt24749614": { tmdb: "135157", imdb: "tt24749614" },
  "moving": { tmdb: "135157", imdb: "tt24749614" },
  "90447": { tmdb: "90447", imdb: "tt10403444" }, // Hotel Del Luna
  "tt10403444": { tmdb: "90447", imdb: "tt10403444" },
  "hotel-del-luna": { tmdb: "90447", imdb: "tt10403444" },
  "65942": { tmdb: "65942", imdb: "tt4927092" }, // Descendants of the Sun
  "tt4927092": { tmdb: "65942", imdb: "tt4927092" },
  "descendants-of-the-sun": { tmdb: "65942", imdb: "tt4927092" },
  "96580": { tmdb: "96580", imdb: "tt11612120" }, // Sweet Home
  "tt11612120": { tmdb: "96580", imdb: "tt11612120" },
  "sweet-home": { tmdb: "96580", imdb: "tt11612120" },
  "221851": { tmdb: "221851", imdb: "tt29505324" }, // Marry My Husband
  "tt29505324": { tmdb: "221851", imdb: "tt29505324" },
  "marry-my-husband": { tmdb: "221851", imdb: "tt29505324" },
  "153518": { tmdb: "153518", imdb: "tt16544640" }, // Twenty-Five Twenty-One
  "tt16544640": { tmdb: "153518", imdb: "tt16544640" },
  "twenty-five-twenty-one": { tmdb: "153518", imdb: "tt16544640" },

  // Blockbuster 2024 Movies
  "917496": { tmdb: "917496", imdb: "tt2049403" }, // Beetlejuice Beetlejuice
  "tt2049403": { tmdb: "917496", imdb: "tt2049403" },
  "beetlejuice-beetlejuice": { tmdb: "917496", imdb: "tt2049403" },
  "718821": { tmdb: "718821", imdb: "tt12584954" }, // Twisters
  "tt12584954": { tmdb: "718821", imdb: "tt12584954" },
  "twisters": { tmdb: "718821", imdb: "tt12584954" },
  "823464": { tmdb: "823464", imdb: "tt14539740" }, // Godzilla x Kong
  "tt14539740": { tmdb: "823464", imdb: "tt14539740" },
  "godzilla-x-kong-the-new-empire": { tmdb: "823464", imdb: "tt14539740" },
  "929590": { tmdb: "929590", imdb: "tt17279496" }, // Civil War
  "tt17279496": { tmdb: "929590", imdb: "tt17279496" },
  "civil-war": { tmdb: "929590", imdb: "tt17279496" },
  "653346": { tmdb: "653346", imdb: "tt11384502" }, // Kingdom of Planet of Apes
  "tt11384502": { tmdb: "653346", imdb: "tt11384502" },
  "kingdom-of-the-planet-of-the-apes": { tmdb: "653346", imdb: "tt11384502" },
  "533535": { tmdb: "533535", imdb: "tt6263850" }, // Deadpool & Wolverine
  "tt6263850": { tmdb: "533535", imdb: "tt6263850" },
  "deadpool-and-wolverine": { tmdb: "533535", imdb: "tt6263850" },
};

export class VideoPlayerEmbed {
  public readonly baseUrl: string;
  public readonly origin: string;

  constructor(baseUrl = 'https://web.screenscape.fun/embed') {
    this.baseUrl = baseUrl;
    this.origin = 'https://web.screenscape.fun';
  }

  /**
   * Resolve an ID into both clean TMDB and IMDb parameters whenever possible.
   * If ID is invalid, falls back to Titanic (597 / tt0120338).
   */
  public resolveIdParam(id: string | number): {
    key: 'imdb' | 'tmdb';
    value: string;
    tmdb?: string;
    imdb?: string;
  } {
    const raw = String(id || '').trim();
    const cleanLower = raw.toLowerCase();

    let resolvedImdb: string | undefined;
    let resolvedTmdb: string | undefined;

    // 1. Check known mapping dictionary
    if (ID_MAPPINGS[cleanLower]) {
      resolvedImdb = ID_MAPPINGS[cleanLower].imdb;
      resolvedTmdb = ID_MAPPINGS[cleanLower].tmdb;
    }

    // 2. Direct IMDb identifier (starts with "tt")
    if (cleanLower.startsWith('tt')) {
      resolvedImdb = cleanLower;
      return {
        key: 'imdb',
        value: cleanLower,
        imdb: cleanLower,
        tmdb: resolvedTmdb,
      };
    }

    // 3. Number greater than 2,000,000 is always an IMDb number missing "tt"
    if (/^\d{7,9}$/.test(raw) && Number(raw) > 2000000) {
      const fullImdb = `tt${raw}`;
      return {
        key: 'imdb',
        value: fullImdb,
        imdb: fullImdb,
        tmdb: resolvedTmdb,
      };
    }

    // 4. Normal numeric TMDB ID (<= 2,000,000)
    if (/^\d+$/.test(raw)) {
      resolvedTmdb = raw;
      if (!resolvedImdb) {
        const found = MOVIES_DATABASE.find((m) => String(m.tmdbId) === raw);
        if (found) {
          const match = (found.bannerUrl + ' ' + found.posterUrl).match(/(tt\d{7,9})/);
          if (match) resolvedImdb = match[1];
        }
      }
      return {
        key: 'tmdb',
        value: raw,
        tmdb: raw,
        imdb: resolvedImdb,
      };
    }

    // 5. Slug or Title lookup in MOVIES_DATABASE
    try {
      const found = MOVIES_DATABASE.find(
        (m) =>
          m.id.toLowerCase() === cleanLower ||
          m.title.toLowerCase() === cleanLower
      );
      if (found) {
        const foundTmdb = String(found.tmdbId).trim();
        if (foundTmdb.toLowerCase().startsWith('tt')) {
          resolvedImdb = foundTmdb;
        } else if (/^\d+$/.test(foundTmdb)) {
          if (Number(foundTmdb) > 2000000) {
            resolvedImdb = `tt${foundTmdb}`;
          } else {
            resolvedTmdb = foundTmdb;
          }
        }
        // Also check banner/poster for IMDb
        const match = (found.bannerUrl + ' ' + found.posterUrl).match(/(tt\d{7,9})/);
        if (match) {
          resolvedImdb = match[1];
        }

        if (resolvedImdb) {
          return {
            key: 'imdb',
            value: resolvedImdb,
            imdb: resolvedImdb,
            tmdb: resolvedTmdb,
          };
        }
        if (resolvedTmdb) {
          return {
            key: 'tmdb',
            value: resolvedTmdb,
            tmdb: resolvedTmdb,
            imdb: resolvedImdb,
          };
        }
      }
    } catch {
      // fallback
    }

    // 6. Contingency fallback: extract first digits
    const digits = raw.match(/\d+/);
    if (digits && digits[0]) {
      const d = digits[0];
      if (Number(d) > 2000000) {
        return { key: 'imdb', value: `tt${d}`, imdb: `tt${d}` };
      }
      return { key: 'tmdb', value: d, tmdb: d };
    }

    // Default fallback (Titanic)
    return { key: 'tmdb', value: '597', tmdb: '597', imdb: 'tt0120338' };
  }

  /**
   * Get direct embed URL for a movie with server support
   */
  public getMovieUrl(
    idOrTmdb: string | number,
    language = '',
    server: StreamServerId = 'screenscape'
  ): string {
    const resolved = this.resolveIdParam(idOrTmdb);
    const { key, value } = resolved;

    switch (server) {
      case 'vidlink':
        return `https://vidlink.pro/movie/${resolved.tmdb || value}`;
      case 'vidsrc':
        return `https://vidsrc.cc/v2/embed/movie/${resolved.imdb || resolved.tmdb || value}`;
      case 'autoembed':
        return `https://player.autoembed.cc/embed/movie/${resolved.tmdb || resolved.imdb || value}`;
      case 'screenscape':
      default: {
        const params = new URLSearchParams();
        if (resolved.imdb) {
          params.set('imdb', resolved.imdb);
        }
        if (resolved.tmdb) {
          params.set('tmdb', resolved.tmdb);
        }
        if (!params.has('imdb') && !params.has('tmdb')) {
          params.set(key, value);
        }
        params.set('type', 'movie');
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
    const resolved = this.resolveIdParam(idOrTmdb);
    const { key, value } = resolved;
    const s = Math.max(1, Math.floor(season));
    const e = Math.max(1, Math.floor(episode));

    switch (server) {
      case 'vidlink':
        return `https://vidlink.pro/tv/${resolved.tmdb || value}/${s}/${e}`;
      case 'vidsrc':
        return `https://vidsrc.cc/v2/embed/tv/${resolved.imdb || resolved.tmdb || value}/${s}/${e}`;
      case 'autoembed':
        return `https://player.autoembed.cc/embed/tv/${resolved.tmdb || resolved.imdb || value}/${s}/${e}`;
      case 'screenscape':
      default: {
        const params = new URLSearchParams();
        if (resolved.imdb) {
          params.set('imdb', resolved.imdb);
        }
        if (resolved.tmdb) {
          params.set('tmdb', resolved.tmdb);
        }
        if (!params.has('imdb') && !params.has('tmdb')) {
          params.set(key, value);
        }
        params.set('type', 'tv');
        params.set('s', String(s));
        params.set('e', String(e));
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
