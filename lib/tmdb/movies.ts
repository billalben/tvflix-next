import "server-only";

import type { MovieDetail, PaginatedResponse, Movie } from "@/lib/types/tmdb";
import { tmdbFetch } from "./client";

export async function getPopularMovies(page = "1") {
  return tmdbFetch<PaginatedResponse<Movie>>("/movie/popular", { page });
}

export async function getUpcomingMovies(page = "1") {
  return tmdbFetch<PaginatedResponse<Movie>>("/movie/upcoming", { page });
}

export async function getTrendingMovies() {
  return tmdbFetch<PaginatedResponse<Movie>>("/trending/movie/week");
}

export async function getTopRatedMovies(page = "1") {
  return tmdbFetch<PaginatedResponse<Movie>>("/movie/top_rated", { page });
}

export async function getMovieById(id: string) {
  return tmdbFetch<MovieDetail>(`/movie/${id}`, {
    append_to_response: "credits,videos,release_dates",
  });
}

export async function getMovieRecommendations(id: string, page = "1") {
  return tmdbFetch<PaginatedResponse<Movie>>(
    `/movie/${id}/recommendations`,
    { page },
  );
}
