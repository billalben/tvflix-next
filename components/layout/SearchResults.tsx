"use client";

import { Suspense, useEffect } from "react";
import { MovieCard } from "@/components/movies/MovieCard";
import { useSearchState } from "./SearchState";
import { useShell } from "./ShellProvider";

function SearchResultsPanel() {
  const { modalOpen, query, results, resetSearch } = useSearchState();
  const { closeSearch, closeMenu } = useShell();

  useEffect(() => {
    const main = document.querySelector(
      "main.content-scroll",
    ) as HTMLElement | null;
    if (!main) return;
    if (modalOpen) main.style.overflow = "hidden";
    else if (!document.body.classList.contains("shell-scroll-lock")) {
      main.style.overflow = "";
    }
    return () => {
      if (main && !document.body.classList.contains("shell-scroll-lock")) {
        main.style.overflow = "";
      }
    };
  }, [modalOpen]);

  if (!modalOpen || !query.trim()) return null;

  const handleMovieClick = () => {
    resetSearch();
    closeSearch();
    closeMenu();
  };

  return (
    <div
      className="search-modal-scroll fixed inset-x-0 top-(--header-height) bottom-0 z-5 overflow-y-auto bg-surface px-[20px] py-12 text-on-surface md:px-[24px] lg:px-[60px] lg:pt-[60px]"
      role="dialog"
      aria-label={`Search results for ${query}`}
    >
      <p className="mb-2 text-[1.4rem] font-bold text-primary-variant">
        Search Results
      </p>
      <h2 className="mb-6 text-[4rem] leading-tight font-bold tracking-wide text-white md:text-[5.4rem]">
        {query}
      </h2>
      <div className="relative z-2 grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-x-4 gap-y-5">
        {results.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            variant="grid"
            onNavigate={handleMovieClick}
          />
        ))}
      </div>
    </div>
  );
}

export function SearchResults() {
  return (
    <Suspense fallback={null}>
      <SearchResultsPanel />
    </Suspense>
  );
}
