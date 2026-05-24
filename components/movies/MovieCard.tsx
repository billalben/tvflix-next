import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { IMAGE_SIZES, tmdbImageUrl } from "@/lib/constants";
import type { Movie } from "@/lib/types/tmdb";

type MovieCardProps = {
  movie: Movie;
  variant?: "slider" | "grid";
  onNavigate?: () => void;
};

export function MovieCard({
  movie,
  variant = "slider",
  onNavigate,
}: MovieCardProps) {
  const { id, title, poster_path, vote_average, release_date } = movie;
  const year = release_date?.split("-")[0] ?? "";
  const posterUrl = tmdbImageUrl(poster_path, IMAGE_SIZES.poster);

  const widthClass = variant === "grid" ? "w-full" : "w-[200px] shrink-0";

  return (
    <div className={`group relative ${widthClass}`}>
      <figure className="relative aspect-2/3 overflow-hidden rounded-2xl bg-banner">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={title}
            fill
            sizes={
              variant === "grid" ? "(max-width: 768px) 50vw, 200px" : "200px"
            }
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-on-surface-variant">
            No poster
          </div>
        )}
      </figure>
      <h4 className="mt-4 line-clamp-1 text-[2rem] font-bold text-on-surface">
        {title}
      </h4>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-on-surface-variant">
        <span className="flex items-center gap-1">
          <Star className="size-5 fill-rating text-rating" aria-hidden />
          <span>{vote_average.toFixed(1)}</span>
        </span>
        {year && (
          <span className="rounded bg-banner px-1.5 py-0.5 text-[1.4rem] font-bold text-white">
            {year}
          </span>
        )}
      </div>
      <Link
        href={`/movie/${id}`}
        className="absolute inset-0 z-10 rounded-2xl"
        aria-label={`View details for ${title}`}
        onClick={onNavigate}
      />
    </div>
  );
}
