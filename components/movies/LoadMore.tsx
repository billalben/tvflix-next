"use client";

import { useState, useTransition } from "react";
import { loadDiscoverPageAction } from "@/lib/actions/load-discover-page";
import type { Movie } from "@/lib/types/tmdb";
import { MovieCard } from "./MovieCard";
import { Spinner } from "@/components/ui/Spinner";

type LoadMoreProps = {
  filterParams: Record<string, string>;
  initialPage: number;
  totalPages: number;
};

export function LoadMore({
  filterParams,
  initialPage,
  totalPages,
}: LoadMoreProps) {
  const [page, setPage] = useState(initialPage);
  const [maxPages, setMaxPages] = useState(totalPages);
  const [extraMovies, setExtraMovies] = useState<Movie[]>([]);
  const [isPending, startTransition] = useTransition();

  const showButton = page < maxPages;

  const handleLoadMore = () => {
    const nextPage = page + 1;
    startTransition(async () => {
      const { results, total_pages } = await loadDiscoverPageAction(
        filterParams,
        nextPage,
      );
      setExtraMovies((prev) => [...prev, ...results]);
      setPage(nextPage);
      if (total_pages) setMaxPages(total_pages);
    });
  };

  if (!showButton && extraMovies.length === 0) return null;

  return (
    <>
      {extraMovies.length > 0 && (
        <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
          {extraMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} variant="grid" />
          ))}
        </div>
      )}
      {showButton && (
        <button
          type="button"
          onClick={handleLoadMore}
          disabled={isPending}
          aria-busy={isPending}
          className="mx-auto my-9 flex items-center gap-2 rounded-lg bg-primary-variant px-6 py-3 text-[1.5rem] font-bold text-white transition-colors hover:bg-[hsl(350,67%,39%)] disabled:opacity-70"
        >
          {isPending && <Spinner className="size-5 border-2" />}
          Load More
        </button>
      )}
    </>
  );
}
