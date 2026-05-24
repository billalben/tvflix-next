import "server-only";

import type { PaginatedResponse, Movie } from "@/lib/types/tmdb";
import { tmdbFetch } from "./client";

export async function discoverMovies(
  filterParams: Record<string, string>,
  page = "1",
) {
  return tmdbFetch<PaginatedResponse<Movie>>("/discover/movie", {
    ...filterParams,
    page,
  });
}
