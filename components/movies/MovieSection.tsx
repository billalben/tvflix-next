import type { Movie } from "@/lib/types/tmdb";
import { MovieCard } from "./MovieCard";

type MovieSectionProps = {
  title: string;
  movies: Movie[];
};

export function MovieSection({ title, movies }: MovieSectionProps) {
  return (
    <section className="mb-12 pt-8" aria-label={title}>
      <div className="title-wrapper mb-6">
        <h3 className="text-[2.6rem] font-bold tracking-wide text-on-surface">
          {title}
        </h3>
      </div>
      <div className="slider-list">
        <div className="slider-inner">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  );
}
