import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MovieDetailView } from "@/components/detail/MovieDetailView";
import {
  getMovieById,
  getMovieRecommendations,
} from "@/lib/tmdb/movies";
import { TmdbError } from "@/lib/tmdb/client";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const movie = await getMovieById(id);
    return { title: movie.title };
  } catch {
    return { title: "Movie" };
  }
}

export default async function MovieDetailPage({ params }: PageProps) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) notFound();

  let movie;
  let recommendations;

  try {
    [movie, recommendations] = await Promise.all([
      getMovieById(id),
      getMovieRecommendations(id),
    ]);
  } catch (e) {
    if (e instanceof TmdbError && e.status === 404) notFound();
    throw e;
  }

  return (
    <MovieDetailView
      movie={movie}
      recommendations={recommendations.results}
    />
  );
}
