"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useSearchState } from "./SearchState";
import { useShell } from "./ShellProvider";

export function SearchRouteReset() {
  const pathname = usePathname();
  const { resetSearch } = useSearchState();
  const { closeSearch, closeMenu } = useShell();

  useEffect(() => {
    resetSearch();
    closeSearch();
    closeMenu();
  }, [pathname, resetSearch, closeSearch, closeMenu]);

  return null;
}
