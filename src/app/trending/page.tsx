import MovieCard from "@/components/MovieCard";
import { MOVIES_DATABASE } from "@/data/movies";
import { Flame } from "lucide-react";

export default function TrendingPage() {
  const trending = [...MOVIES_DATABASE].reverse();

  return (
    <div className="min-h-screen bg-background pt-24 pb-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Flame className="w-7 h-7 text-orange-500" />
          <h1 className="text-3xl font-extrabold text-white">Trending Movies & Shows</h1>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {trending.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="w-full flex justify-center">
              <MovieCard movie={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
