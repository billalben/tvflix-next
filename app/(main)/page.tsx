import { HeroSlider } from "@/components/home/HeroSlider";
import { MovieSection } from "@/components/movies/MovieSection";
import { getGenres } from "@/lib/tmdb/genres";
import {
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMovies,
  getUpcomingMovies,
} from "@/lib/tmdb/movies";
import { buildGenreMap } from "@/lib/types/tmdb";

export default async function HomePage() {
  const [{ genres }, popular, upcoming, trending, topRated] = await Promise.all([
    getGenres(),
    getPopularMovies(),
    getUpcomingMovies(),
    getTrendingMovies(),
    getTopRatedMovies(),
  ]);

  const genreMap = buildGenreMap(genres);

  return (
    <>
      <HeroSlider movies={popular.results} genreMap={genreMap} />
      <MovieSection title="Upcoming Movies" movies={upcoming.results} />
      <MovieSection
        title="Weekly Trending Movies"
        movies={trending.results}
      />
      <MovieSection title="Top rated Movies" movies={topRated.results} />
    </>
  );
}
