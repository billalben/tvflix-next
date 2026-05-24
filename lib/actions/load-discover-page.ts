"use server";

import { discoverMovies } from "@/lib/tmdb/discover";
import type { Movie } from "@/lib/types/tmdb";

export async function loadDiscoverPageAction(
  filterParams: Record<string, string>,
  page: number,
): Promise<{
  results: Movie[];
  total_pages: number;
  error?: string;
}> {
  try {
    const data = await discoverMovies(filterParams, String(page));
    return { results: data.results, total_pages: data.total_pages };
  } catch {
    return { results: [], total_pages: 0, error: "Failed to load movies" };
  }
}
