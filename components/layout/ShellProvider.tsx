"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type ShellContextValue = {
  menuOpen: boolean;
  searchOpen: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
  toggleSearch: () => void;
  closeSearch: () => void;
  openSearch: () => void;
};

const ShellContext = createContext<ShellContextValue | null>(null);

export function useShell() {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useShell must be used within ShellProvider");
  return ctx;
}

export function ShellProvider({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setMenuOpen((v) => !v);
    setSearchOpen(false);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const toggleSearch = useCallback(() => {
    setSearchOpen((v) => !v);
    setMenuOpen(false);
  }, []);

  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const openSearch = useCallback(() => {
    setSearchOpen(true);
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    const main = document.querySelector(
      "main.content-scroll",
    ) as HTMLElement | null;
    if (menuOpen) {
      document.body.classList.add("shell-scroll-lock");
    } else {
      document.body.classList.remove("shell-scroll-lock");
    }
    if (main) {
      main.style.overflow = menuOpen || searchOpen ? "hidden" : "";
    }
    return () => {
      document.body.classList.remove("shell-scroll-lock");
      if (main) main.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  return (
    <ShellContext.Provider
      value={{
        menuOpen,
        searchOpen,
        toggleMenu,
        closeMenu,
        toggleSearch,
        closeSearch,
        openSearch,
      }}
    >
      {children}
    </ShellContext.Provider>
  );
}
