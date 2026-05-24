export type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids?: number[];
  runtime?: number;
  genres?: { id: number; name: string }[];
};

export type PaginatedResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

export type Genre = {
  id: number;
  name: string;
};

export type GenresResponse = {
  genres: Genre[];
};

export type CastMember = {
  name: string;
  character?: string;
};

export type CrewMember = {
  name: string;
  job: string;
};

export type Video = {
  key: string;
  name: string;
  site: string;
  type: string;
};

export type ReleaseDateEntry = {
  certification: string;
  release_date: string;
};

export type ReleaseDatesResult = {
  iso_3166_1: string;
  release_dates: ReleaseDateEntry[];
};

export type MovieDetail = Movie & {
  runtime: number;
  credits: {
    cast: CastMember[];
    crew: CrewMember[];
  };
  videos: {
    results: Video[];
  };
  release_dates: {
    results: ReleaseDatesResult[];
  };
};

export function buildGenreMap(genres: Genre[]): Record<number, string> {
  return Object.fromEntries(genres.map((g) => [g.id, g.name]));
}

export function genreIdsToString(
  genreIds: number[],
  genreMap: Record<number, string>,
): string {
  return genreIds
    .map((id) => genreMap[id])
    .filter(Boolean)
    .join(", ");
}

export function getCertification(movie: MovieDetail): string {
  const us = movie.release_dates?.results?.find(
    (r) => r.iso_3166_1 === "US",
  );
  const entry = us?.release_dates?.find((d) => d.certification);
  if (entry?.certification) return entry.certification;
  for (const country of movie.release_dates?.results ?? []) {
    const cert = country.release_dates?.find((d) => d.certification);
    if (cert?.certification) return cert.certification;
  }
  return "NR";
}

export function filterYoutubeTrailers(videos: Video[]): Video[] {
  return videos.filter(
    (v) =>
      (v.type === "Trailer" || v.type === "Teaser") && v.site === "YouTube",
  );
}

export function getCastNames(cast: CastMember[], limit = 10): string {
  return cast
    .slice(0, limit)
    .map((c) => c.name)
    .join(", ");
}

export function getDirectorNames(crew: CrewMember[]): string {
  return crew
    .filter((c) => c.job === "Director")
    .map((c) => c.name)
    .join(", ");
}
