"use client";

import Image from "next/image";
import { Suspense } from "react";
import type { Genre } from "@/lib/types/tmdb";
import { LANGUAGE_LINKS } from "@/lib/constants";
import { useShell } from "./ShellProvider";
import { SidebarLink } from "./SidebarLink";

type SidebarProps = {
  genres: Genre[];
};

function SidebarContent({ genres }: SidebarProps) {
  const { menuOpen } = useShell();

  return (
    <aside
      className={`sidebar-scroll fixed top-(--header-height) bottom-0 z-4 h-[calc(100vh-var(--header-height))] w-(--sidebar-width) max-w-[85vw] overflow-y-auto border-t border-banner bg-background transition-[transform,visibility] duration-500 lg:static lg:z-auto lg:h-[calc(100vh-var(--header-height))] lg:max-w-none lg:shrink-0 lg:overflow-y-auto lg:border-t-0 ${
        menuOpen
          ? "visible translate-x-0"
          : "invisible -translate-x-full pointer-events-none lg:visible lg:translate-x-0 lg:pointer-events-auto"
      }`}
      aria-label="Navigation"
    >
      <div className="flex min-h-full flex-col">
        <nav className="grid flex-1 gap-5 px-9 py-9 lg:px-14">
          <div className="grid gap-2">
            <p className="mb-2 text-[2rem] font-bold">Genre</p>
            <div className="grid gap-2">
              {genres.map((genre) => (
                <SidebarLink
                  key={genre.id}
                  href={`/movies?with_genres=${genre.id}&name=${encodeURIComponent(genre.name)}`}
                >
                  {genre.name}
                </SidebarLink>
              ))}
            </div>
          </div>
          <div className="grid gap-2">
            <p className="mb-2 text-[2rem] font-bold">Language</p>
            <div className="grid gap-2">
              {LANGUAGE_LINKS.map(({ param, name }) => (
                <SidebarLink
                  key={param}
                  href={`/movies?${param}&name=${encodeURIComponent(name)}`}
                >
                  {name}
                </SidebarLink>
              ))}
            </div>
          </div>
        </nav>
        <div className="mt-4 shrink-0 border-t border-banner px-9 pt-7 pb-9 lg:px-14">
          <p className="mb-5 text-lg text-on-surface-variant">
            Copyright {new Date().getFullYear()}{" "}
            <a
              href="https://github.com/billalben"
              target="_blank"
              rel="noopener noreferrer"
              className="inline text-[hsl(240,45.5%,82.7%)] hover:underline"
            >
              billal ben
            </a>
          </p>
          <Image
            src="/images/tmdb-logo.svg"
            width={130}
            height={17}
            alt="The Movie Database logo"
          />
        </div>
      </div>
    </aside>
  );
}

export function Sidebar({ genres }: SidebarProps) {
  return (
    <Suspense fallback={null}>
      <SidebarContent genres={genres} />
    </Suspense>
  );
}
