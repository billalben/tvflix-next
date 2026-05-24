"use client";

import { useCallback, useEffect, useRef, useTransition } from "react";
import { Search } from "lucide-react";
import { searchMoviesAction } from "@/lib/actions/search-movies";
import { useSearchState } from "./SearchState";
import { Spinner } from "@/components/ui/Spinner";
import { useShell } from "./ShellProvider";

type SearchFieldProps = {
  className?: string;
  autoFocus?: boolean;
};

export function SearchField({ className = "", autoFocus }: SearchFieldProps) {
  const { closeMenu } = useShell();
  const { query, setQuery, setResults, setModalOpen, setIsSearching } =
    useSearchState();
  const [isPending, startTransition] = useTransition();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    setIsSearching(isPending);
  }, [isPending, setIsSearching]);

  const runSearch = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      if (!trimmed) {
        setResults([]);
        setModalOpen(false);
        return;
      }

      startTransition(async () => {
        const { results: movies } = await searchMoviesAction(trimmed);
        setResults(movies);
        setModalOpen(true);
      });
    },
    [setResults, setModalOpen],
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (!value.trim()) {
      setResults([]);
      setModalOpen(false);
      return;
    }

    timeoutRef.current = setTimeout(() => runSearch(value), 600);
  };

  return (
    <div className={`relative ${className}`}>
      {isPending && (
        <span className="absolute top-1/2 right-3 z-10 -translate-y-1/2">
          <Spinner className="size-5 border-2" />
        </span>
      )}

      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-8 -translate-y-1/2 text-on-surface-variant opacity-50 peer-focus:opacity-0"
        aria-hidden
      />
      <input
        ref={inputRef}
        type="text"
        name="search"
        aria-label="Search movies"
        placeholder="Search any movies ..."
        autoComplete="off"
        value={query}
        onChange={handleChange}
        onFocus={closeMenu}
        className="peer h-[40px] w-full rounded-lg bg-banner pr-24 pl-11 text-on-background outline-none transition-shadow placeholder:text-on-surface-variant hover:shadow-[0_0_0_2px_var(--on-surface-variant)] focus:pl-4 focus:shadow-[0_0_0_2px_var(--on-surface)]"
      />
    </div>
  );
}
