export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-banner ${className}`}
      aria-hidden
    />
  );
}

export function MovieCardSkeleton() {
  return (
    <div className="w-[200px] shrink-0">
      <Skeleton className="aspect-2/3 w-full rounded-2xl" />
      <Skeleton className="mt-4 h-5 w-3/4" />
      <Skeleton className="mt-2 h-4 w-1/2" />
    </div>
  );
}

export function BannerSkeleton() {
  return <Skeleton className="h-[700px] w-full rounded-3xl" />;
}

export function MovieSectionSkeleton() {
  return (
    <section className="mb-12 pt-8" aria-hidden>
      <div className="title-wrapper mb-6">
        <Skeleton className="h-[2.6rem] w-48" />
      </div>
      <div className="slider-list">
        <div className="slider-inner">
          {Array.from({ length: 6 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
