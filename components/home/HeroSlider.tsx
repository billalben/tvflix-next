"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Play } from "lucide-react";
import { IMAGE_SIZES, tmdbImageUrl } from "@/lib/constants";
import type { Movie } from "@/lib/types/tmdb";

type HeroSliderProps = {
  movies: Movie[];
  genreMap: Record<number, string>;
};

function genreLabel(
  genreIds: number[] | undefined,
  genreMap: Record<number, string>,
) {
  if (!genreIds?.length) return "";
  return genreIds
    .map((id) => genreMap[id])
    .filter(Boolean)
    .join(", ");
}

export function HeroSlider({ movies, genreMap }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!movies.length) return null;

  return (
    <div
      className="relative mb-12 h-[700px] overflow-hidden rounded-3xl md:h-[500px]"
      aria-label="Popular Movies"
    >
      <div className="banner-slider pointer-events-none relative z-0 h-full">
        {movies.map((movie, index) => {
          const backdrop = tmdbImageUrl(
            movie.backdrop_path ?? movie.poster_path,
            IMAGE_SIZES.backdrop,
          );
          const isActive = index === activeIndex;

          return (
            <div
              key={movie.id}
              className={`hero-slide ${isActive ? "active" : ""}`}
            >
              {backdrop && (
                <Image
                  src={backdrop}
                  alt={movie.title}
                  fill
                  priority={index === 0}
                  className="object-cover"
                  sizes="100vw"
                />
              )}
              <div className="banner-content pointer-events-auto absolute right-6 bottom-[206px] left-6 z-2 max-w-none text-text-muted md:bottom-1/2 md:left-[50px] md:max-w-[500px] md:translate-y-1/2 lg:left-[100px]">
                <h2 className="heading mb-4 line-clamp-3 text-[4rem] leading-tight font-bold tracking-wide text-white md:text-[5.4rem]">
                  {movie.title}
                </h2>
                <div className="meta-list mb-3 flex flex-wrap items-center gap-3">
                  <span>{movie.release_date?.split("-")[0]}</span>
                  <span className="card-badge rounded bg-banner px-1.5 py-0.5 text-[1.4rem] font-bold text-white">
                    {movie.vote_average.toFixed(1)}
                  </span>
                </div>
                <p className="genre my-3">
                  {genreLabel(movie.genre_ids, genreMap)}
                </p>
                <p className="banner-text mb-6 line-clamp-2">
                  {movie.overview}
                </p>
                <Link
                  href={`/movie/${movie.id}`}
                  className="btn inline-flex max-w-max items-center gap-3 rounded-lg bg-primary px-5 py-3 text-[1.5rem] font-bold text-white transition-shadow hover:shadow-[0_2px_4px_hsla(350,100%,43%,0.3)]"
                >
                  <Play className="size-6" aria-hidden />
                  <span>Watch Now</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="slider-control pointer-events-auto absolute right-0 bottom-5 left-5 z-20 select-none overflow-x-auto rounded-l-2xl p-1 [-ms-overflow-style:none] scrollbar-none sm:left-[calc(100%-400px)] [&::-webkit-scrollbar]:hidden">
        <div className="control-inner flex gap-3 after:min-w-3 after:content-['']">
          {movies.map((movie, index) => {
            const poster = tmdbImageUrl(
              movie.poster_path,
              IMAGE_SIZES.posterSmall,
            );
            const isActive = index === activeIndex;

            return (
              <button
                key={movie.id}
                type="button"
                aria-label={`Slide to ${movie.title}`}
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className={`hero-control-thumb relative aspect-2/3 cursor-pointer overflow-hidden border-0 bg-banner ${isActive ? "active" : ""}`}
              >
                {poster && (
                  <Image
                    src={poster}
                    alt=""
                    fill
                    sizes="100px"
                    className="object-cover"
                    draggable={false}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
