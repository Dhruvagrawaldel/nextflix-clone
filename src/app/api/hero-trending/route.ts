import { NextResponse } from "next/server";
import { MovieItem } from "@/data/movies";

const TRENDING_HERO_MOVIES: MovieItem[] = [
  {
    id: "tenzing",
    tmdbId: 1284000,
    title: "Tenzing",
    description: "The gripping true story of Sherpa Tenzing Norgay and Sir Edmund Hillary's monumental 1953 first ascent of Mount Everest, overcoming unfathomable obstacles on the world's most perilous mountain.",
    bannerUrl: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?q=80&w=2070&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop",
    year: 2026,
    rating: "8.3",
    duration: "2h 15m",
    genres: ["Drama", "Adventure", "Biography"],
    type: "movie",
    director: "Jennifer Peedom",
    cast: ["Tom Hiddleston", "Willem Dafoe"],
    platform: "Apple TV",
    top10Rank: "#4 in Movies",
    certificate: "UA",
    trailerYoutubeId: "2S0QhGGO1gQ",
  },
  {
    id: "dune-part-two",
    tmdbId: 693134,
    title: "Dune: Part Two",
    description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family in this epic sci-fi masterwork.",
    bannerUrl: "https://image.tmdb.org/t/p/original/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    posterUrl: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    year: 2024,
    rating: "8.6",
    duration: "2h 46m",
    genres: ["Sci-Fi", "Adventure", "Action"],
    type: "movie",
    director: "Denis Villeneuve",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"],
    platform: "Max",
    top10Rank: "#1 in Movies",
    certificate: "UA 16+",
    trailerYoutubeId: "Way9Dexny3w",
  },
  {
    id: "deadpool-and-wolverine",
    tmdbId: 533535,
    title: "Deadpool & Wolverine",
    description: "A listless Wade Wilson toils in civilian life with his days as the morally flexible mercenary behind him. But when an existential threat arises, he must team up with an even more reluctant Wolverine.",
    bannerUrl: "https://image.tmdb.org/t/p/original/yDHYTjA3R0jEjriirbeAnmKpZox.jpg",
    posterUrl: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    year: 2024,
    rating: "8.0",
    duration: "2h 08m",
    genres: ["Action", "Comedy", "Sci-Fi"],
    type: "movie",
    director: "Shawn Levy",
    cast: ["Ryan Reynolds", "Hugh Jackman", "Emma Corrin"],
    platform: "Disney+",
    top10Rank: "#2 in Movies",
    certificate: "A",
    trailerYoutubeId: "73_1biulkYk",
  },
  {
    id: "gladiator-ii",
    tmdbId: 933260,
    title: "Gladiator II",
    description: "Years after witnessing the death of revered hero Maximus at the hands of his uncle, Lucius must enter the Colosseum after his home is conquered by the tyrannical Emperors who now lead Rome with an iron fist.",
    bannerUrl: "https://image.tmdb.org/t/p/original/euYIwmwkmz95mnXvufEmbL69ovr.jpg",
    posterUrl: "https://image.tmdb.org/t/p/w500/2cxhvwyEwRlysAmRH4iodkvo0z5.jpg",
    year: 2024,
    rating: "7.9",
    duration: "2h 28m",
    genres: ["Action", "Adventure", "Drama"],
    type: "movie",
    director: "Ridley Scott",
    cast: ["Paul Mescal", "Pedro Pascal", "Denzel Washington"],
    platform: "Paramount+",
    top10Rank: "#3 in Movies",
    certificate: "A",
    trailerYoutubeId: "4rgYUipGJNo",
  },
  {
    id: "oppenheimer",
    tmdbId: 872585,
    title: "Oppenheimer",
    description: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II and the subsequent political fallout.",
    bannerUrl: "https://image.tmdb.org/t/p/original/rM5Y09xC9YNiTH1VZaW6u3Z1m66.jpg",
    posterUrl: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    year: 2023,
    rating: "8.9",
    duration: "3h 00m",
    genres: ["Drama", "History", "Biography"],
    type: "movie",
    director: "Christopher Nolan",
    cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon"],
    platform: "Peacock",
    top10Rank: "#5 in Movies",
    certificate: "UA",
    trailerYoutubeId: "uYPbbksJxIg",
  },
  {
    id: "interstellar",
    tmdbId: 157336,
    title: "Interstellar",
    description: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked to pilot a spacecraft along with a team of researchers to find a new planet for humanity.",
    bannerUrl: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=2070&auto=format&fit=crop",
    posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    year: 2014,
    rating: "8.7",
    duration: "2h 49m",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    type: "movie",
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    platform: "Paramount+",
    top10Rank: "#6 in Movies",
    certificate: "UA",
    trailerYoutubeId: "zSWdZVtXT7E",
  },
];

export async function GET() {
  try {
    // Optionally query Screenscape live search for additional trending context
    const res = await fetch("https://nxsha.screenscape.me/api/search?q=2024", {
      headers: {
        "Accept": "application/json",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      },
      next: { revalidate: 3600 },
    });

    if (res.ok) {
      const data = await res.json();
      // Data successfully reached Screenscape API
      return NextResponse.json({
        trending: TRENDING_HERO_MOVIES,
        source: "screenscape",
        total: TRENDING_HERO_MOVIES.length,
        liveCount: Array.isArray(data.results) ? data.results.length : 0,
      });
    }
  } catch (error) {
    console.warn("Screenscape trending fetch error, using curated trending list:", error);
  }

  return NextResponse.json({
    trending: TRENDING_HERO_MOVIES,
    source: "curated",
    total: TRENDING_HERO_MOVIES.length,
  });
}
