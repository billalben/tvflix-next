import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LoadMore } from "@/components/movies/LoadMore";
import { MovieGrid } from "@/components/movies/MovieGrid";
import { discoverMovies } from "@/lib/tmdb/discover";

const DISCOVER_KEYS = ["with_genres", "with_original_language"] as const;

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getFilterFromSearchParams(
  params: Record<string, string | string[] | undefined>,
): { filterParams: Record<string, string>; name: string } | null {
  const name =
    typeof params.name === "string" ? params.name : params.name?.[0];
  if (!name) return null;

  for (const key of DISCOVER_KEYS) {
    const value =
      typeof params[key] === "string" ? params[key] : params[key]?.[0];
    if (value) {
      return { filterParams: { [key]: value }, name };
    }
  }
  return null;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const parsed = getFilterFromSearchParams(params);
  if (!parsed) return { title: "Movies" };
  return { title: `${parsed.name} Movies` };
}

export default async function MoviesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const parsed = getFilterFromSearchParams(params);
  if (!parsed) notFound();

  const { filterParams, name } = parsed;
  const data = await discoverMovies(filterParams, "1");

  return (
    <section aria-label={`${name} Movies`}>
      <div className="mb-6">
        <h1 className="text-[4rem] leading-tight font-bold tracking-wide text-white">
          All {name} Movies
        </h1>
      </div>
      <MovieGrid movies={data.results} />
      <LoadMore
        filterParams={filterParams}
        initialPage={1}
        totalPages={data.total_pages}
      />
    </section>
  );
}
