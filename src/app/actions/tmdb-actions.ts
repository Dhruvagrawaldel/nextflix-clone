'use server';

export async function fetchTmdbMovie(tmdbId: string) {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    return { error: 'TMDB_API_KEY is not configured.' };
  }

  if (!tmdbId) {
    return { error: 'TMDB ID is required.' };
  }

  try {
    console.log(`Fetching TMDB ID: ${tmdbId} with key: ${apiKey.substring(0, 4)}...`);
    const res = await fetch(`https://api.themoviedb.org/3/movie/${tmdbId}?api_key=${apiKey}`, {
      cache: 'no-store'
    });

    if (!res.ok) {
      const data = await res.json();
      console.error('TMDB API Error Response:', data);
      return { error: data.status_message || `Failed to fetch (Status: ${res.status})` };
    }

    const data = await res.json();
    
    // Map TMDB response to our form fields
    const title = data.title || data.original_title;
    const description = data.overview;
    const thumbnail_url = data.poster_path ? `https://image.tmdb.org/t/p/w500${data.poster_path}` : '';
    const genre = data.genres && data.genres.length > 0 ? data.genres[0].name : '';
    const release_year = data.release_date ? parseInt(data.release_date.split('-')[0], 10) : '';

    return {
      success: true,
      data: {
        title,
        description,
        thumbnail_url,
        genre,
        release_year
      }
    };
  } catch (error: unknown) {
    console.error('Error fetching from TMDB:', error);
    return { error: 'An unexpected error occurred while fetching from TMDB.' };
  }
}
