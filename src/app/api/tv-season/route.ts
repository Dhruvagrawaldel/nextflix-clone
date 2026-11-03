import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const seasonNum = searchParams.get("season");

  if (!id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  // 1. If it's an IMDb ID (tt...), fetch real seasons and episodes from Cinemeta
  if (id.toLowerCase().startsWith("tt")) {
    try {
      const res = await fetch(`https://v3-cinemeta.strem.io/meta/series/${id}.json`, {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(4500),
      });

      if (res.ok) {
        const data = await res.json();
        const videos: Array<{
          season?: number | string;
          number?: number | string;
          episode?: number | string;
          name?: string;
          title?: string;
          overview?: string;
          description?: string;
          thumbnail?: string;
          runtime?: number | string;
          rating?: number | string;
          released?: string;
          firstAired?: string;
        }> = data.meta && Array.isArray(data.meta.videos) ? data.meta.videos : [];

        if (seasonNum) {
          const num = Number(seasonNum);
          const seasonVideos = videos.filter((v) => Number(v.season) === num);

          if (seasonVideos.length > 0) {
            const episodes = seasonVideos
              .map((v) => ({
                episode_number: Number(v.number || v.episode || 1),
                name: v.name || v.title || `Episode ${v.number || v.episode || 1}`,
                overview: v.overview || v.description || "",
                still_path: v.thumbnail || null,
                runtime: v.runtime ? Number(v.runtime) : null,
                vote_average: v.rating ? parseFloat(String(v.rating)) : 8.5,
                air_date: v.released || v.firstAired || "",
                season_number: num,
              }))
              .sort((a, b) => a.episode_number - b.episode_number);

            return NextResponse.json({
              season_number: num,
              episode_count: episodes.length,
              episodes,
            });
          }
        } else {
          // Return season metadata
          const seasonsMap = new Map<number, number>();
          for (const v of videos) {
            const s = Number(v.season);
            if (s && s >= 1) {
              seasonsMap.set(s, (seasonsMap.get(s) || 0) + 1);
            }
          }

          if (seasonsMap.size > 0) {
            const seasons = Array.from(seasonsMap.entries())
              .map(([num, count]) => ({
                season_number: num,
                episode_count: count,
                name: `Season ${num}`,
              }))
              .sort((a, b) => a.season_number - b.season_number);

            return NextResponse.json({
              tmdbId: id,
              name: data.meta.name || "Series",
              number_of_seasons: seasons.length,
              number_of_episodes: videos.length,
              seasons,
            });
          }
        }
      }
    } catch (err) {
      console.warn("Cinemeta tv-season fetch failed, using fallback:", err);
    }
  }

  // 2. Safe Fallback Generation (ensures episodes UI never breaks)
  if (seasonNum) {
    const count = 12;
    const episodes = Array.from({ length: count }, (_, i) => ({
      episode_number: i + 1,
      name: `Episode ${i + 1}`,
      overview: "Stream this episode in full HD with multiple server options.",
      still_path: null,
      runtime: 45,
      vote_average: 8.5,
      air_date: "2024",
      season_number: Number(seasonNum),
    }));
    return NextResponse.json({
      season_number: Number(seasonNum),
      episode_count: count,
      episodes,
    });
  }

  return NextResponse.json({
    tmdbId: id,
    name: "Series",
    number_of_seasons: 3,
    number_of_episodes: 36,
    seasons: Array.from({ length: 3 }, (_, i) => ({
      season_number: i + 1,
      episode_count: 12,
      name: `Season ${i + 1}`,
    })),
  });
}
