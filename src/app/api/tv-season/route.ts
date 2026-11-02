import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tmdbId = searchParams.get("id");
  const seasonNum = searchParams.get("season");

  if (!tmdbId) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  try {
    if (seasonNum) {
      // Fetch specific season episodes
      const res = await fetch(
        `https://nxsha.screenscape.me/api/tv/${tmdbId}/season/${seasonNum}`,
        {
          headers: {
            Accept: "application/json",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
          },
          cache: "no-store",
        }
      );

      if (!res.ok) {
        throw new Error(`API responded with ${res.status}`);
      }

      const data = await res.json();

      const episodes = (data.episodes || []).map(
        (ep: {
          episode_number: number;
          name: string;
          overview: string;
          still_path: string;
          runtime: number;
          vote_average: number;
          air_date: string;
          season_number: number;
        }) => ({
          episode_number: ep.episode_number,
          name: ep.name || `Episode ${ep.episode_number}`,
          overview: ep.overview || "",
          still_path: ep.still_path
            ? `https://image.tmdb.org/t/p/w300${ep.still_path}`
            : null,
          runtime: ep.runtime || null,
          vote_average: ep.vote_average || 0,
          air_date: ep.air_date || "",
          season_number: ep.season_number,
        })
      );

      return NextResponse.json({
        season_number: Number(seasonNum),
        episode_count: episodes.length,
        episodes,
      });
    } else {
      // Fetch show info to get season list
      const res = await fetch(
        `https://nxsha.screenscape.me/api/tv/${tmdbId}`,
        {
          headers: {
            Accept: "application/json",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
          },
          cache: "no-store",
        }
      );

      if (!res.ok) {
        throw new Error(`API responded with ${res.status}`);
      }

      const data = await res.json();

      const seasons = (data.seasons || [])
        .filter(
          (s: { season_number: number; episode_count: number }) =>
            s.season_number >= 1 && s.episode_count > 0
        )
        .map((s: { season_number: number; episode_count: number; name: string }) => ({
          season_number: s.season_number,
          episode_count: s.episode_count,
          name: s.name || `Season ${s.season_number}`,
        }));

      return NextResponse.json({
        tmdbId,
        name: data.name || data.original_name || "",
        number_of_seasons: data.number_of_seasons || 1,
        number_of_episodes: data.number_of_episodes || 0,
        seasons,
      });
    }
  } catch (error) {
    console.error("TV Season API error:", error);
    // Return a minimal fallback
    if (seasonNum) {
      const count = 12;
      const episodes = Array.from({ length: count }, (_, i) => ({
        episode_number: i + 1,
        name: `Episode ${i + 1}`,
        overview: "",
        still_path: null,
        runtime: null,
        vote_average: 0,
        air_date: "",
        season_number: Number(seasonNum),
      }));
      return NextResponse.json({
        season_number: Number(seasonNum),
        episode_count: count,
        episodes,
      });
    }
    return NextResponse.json({ seasons: [], number_of_seasons: 1 });
  }
}
