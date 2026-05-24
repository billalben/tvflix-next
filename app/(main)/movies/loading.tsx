import { Skeleton } from "@/components/ui/Skeleton";
import { MovieCardSkeleton } from "@/components/ui/Skeleton";

export default function MoviesLoading() {
  return (
    <section>
      <Skeleton className="mb-6 h-12 w-64" />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    </section>
  );
}
