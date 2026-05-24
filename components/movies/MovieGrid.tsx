import type { Movie } from "@/lib/types/tmdb";
import { MovieCard } from "./MovieCard";

type MovieGridProps = {
  movies: Movie[];
};

export function MovieGrid({ movies }: MovieGridProps) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} variant="grid" />
      ))}
    </div>
  );
}
