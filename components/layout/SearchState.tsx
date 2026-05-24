"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import type { Movie } from "@/lib/types/tmdb";

type SearchStateValue = {
  query: string;
  setQuery: Dispatch<SetStateAction<string>>;
  results: Movie[];
  setResults: Dispatch<SetStateAction<Movie[]>>;
  modalOpen: boolean;
  setModalOpen: Dispatch<SetStateAction<boolean>>;
  isSearching: boolean;
  setIsSearching: Dispatch<SetStateAction<boolean>>;
  resetSearch: () => void;
};

const SearchStateContext = createContext<SearchStateValue | null>(null);

export function SearchStateProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const resetSearch = useCallback(() => {
    setQuery("");
    setResults([]);
    setModalOpen(false);
    setIsSearching(false);
  }, []);

  return (
    <SearchStateContext.Provider
      value={{
        query,
        setQuery,
        results,
        setResults,
        modalOpen,
        setModalOpen,
        isSearching,
        setIsSearching,
        resetSearch,
      }}
    >
      {children}
    </SearchStateContext.Provider>
  );
}

export function useSearchState() {
  const ctx = useContext(SearchStateContext);
  if (!ctx) {
    throw new Error("useSearchState must be used within SearchStateProvider");
  }
  return ctx;
}
