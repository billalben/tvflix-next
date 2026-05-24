import "server-only";

import type { PaginatedResponse, Movie } from "@/lib/types/tmdb";
import { tmdbFetch } from "./client";

export async function searchMovies(query: string, page = "1") {
  return tmdbFetch<PaginatedResponse<Movie>>("/search/movie", {
    query,
    page,
    include_adult: "false",
  });
}
