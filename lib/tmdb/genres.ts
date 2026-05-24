import "server-only";

import type { GenresResponse } from "@/lib/types/tmdb";
import { tmdbFetch } from "./client";

export async function getGenres() {
  return tmdbFetch<GenresResponse>("/genre/movie/list");
}
