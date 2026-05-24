"use server";

import { searchMovies } from "@/lib/tmdb/search";
import type { Movie } from "@/lib/types/tmdb";

export async function searchMoviesAction(
  query: string,
): Promise<{ results: Movie[]; error?: string }> {
  const trimmed = query.trim();
  if (!trimmed) return { results: [] };

  try {
    const data = await searchMovies(trimmed);
    return { results: data.results };
  } catch {
    return { results: [], error: "Failed to search movies" };
  }
}
