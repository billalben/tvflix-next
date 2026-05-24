"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { SearchField } from "./SearchField";
import { useShell } from "./ShellProvider";

export function Header() {
  const { menuOpen, searchOpen, toggleMenu, toggleSearch, closeMenu } =
    useShell();

  return (
    <header className="relative z-10 flex h-(--header-height) shrink-0 items-center gap-4 px-4 py-4 lg:px-14">
      <Link
        href="/"
        className={`relative z-2 mr-auto shrink-0 ${searchOpen ? "max-md:pointer-events-none max-md:opacity-0" : ""}`}
        onClick={closeMenu}
      >
        <Image
          src="/images/logo.svg"
          width={140}
          height={32}
          alt="Tvflix home"
          priority
          className="lg:w-40"
        />
      </Link>

      {/* Mobile: full-header search overlay */}
      <div
        className={`absolute inset-0 z-1 flex items-center gap-2 bg-background px-4 py-4 md:hidden ${
          searchOpen ? "flex" : "hidden"
        }`}
      >
        <SearchField className="flex-1" autoFocus={searchOpen} />
        <button
          type="button"
          aria-label="Close search"
          onClick={toggleSearch}
          className="shrink-0 rounded-lg bg-banner p-3"
        >
          <X className="size-10 text-on-surface-variant" />
        </button>
      </div>

      {/* Desktop: inline search */}
      <div className="hidden w-[360px] md:block">
        <SearchField />
      </div>

      <button
        type="button"
        aria-label="Open search"
        onClick={toggleSearch}
        className={`shrink-0 rounded-lg bg-banner p-3 md:hidden ${searchOpen ? "hidden" : ""}`}
      >
        <Search className="size-10 text-on-surface-variant" />
      </button>

      <button
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={toggleMenu}
        className={`shrink-0 rounded-lg bg-banner p-3 lg:hidden ${searchOpen ? "hidden" : ""}`}
      >
        {menuOpen ? (
          <X className="size-10 text-on-surface-variant" />
        ) : (
          <Menu className="size-10 text-on-surface-variant" />
        )}
      </button>
    </header>
  );
}
