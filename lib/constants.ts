export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/";

export const IMAGE_SIZES = {
  backdrop: "w1280",
  poster: "w342",
  posterSmall: "w154",
} as const;

export function tmdbImageUrl(
  path: string | null,
  size: (typeof IMAGE_SIZES)[keyof typeof IMAGE_SIZES] = IMAGE_SIZES.poster,
): string {
  if (!path) return "";
  return `${TMDB_IMAGE_BASE}${size}${path}`;
}

export const LANGUAGE_LINKS = [
  { param: "with_original_language=en", name: "English" },
  { param: "with_original_language=hi", name: "Hindi" },
  { param: "with_original_language=bn", name: "Bengali" },
] as const;
