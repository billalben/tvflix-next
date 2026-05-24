import { MovieSectionSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function MovieDetailLoading() {
  return (
    <>
      <div className="movie-detail">
        <div className="backdrop-image" aria-hidden />

        <figure className="poster-box movie-poster">
          <Skeleton className="aspect-2/3 w-full" />
        </figure>

        <div className="detail-box">
          <div className="detail-content">
            <Skeleton className="mb-3 h-[4.8rem] max-w-[min(100%,520px)]" />

            <div className="meta-list">
              <Skeleton className="h-5 w-14" />
              <Skeleton className="h-5 w-16" />
              <Skeleton className="h-5 w-12" />
              <Skeleton className="h-5 w-8 rounded" />
            </div>

            <Skeleton className="genre mt-3 mb-4 h-5 w-2/3 max-w-[400px]" />

            <div className="overview space-y-2">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-11/12" />
              <Skeleton className="h-5 w-4/5" />
            </div>

            <ul className="detail-list">
              <li className="list-item">
                <Skeleton className="list-name h-5 w-[112px] shrink-0 rounded" />
                <Skeleton className="h-5 min-w-0 flex-1" />
              </li>
              <li className="list-item">
                <Skeleton className="list-name h-5 w-[112px] shrink-0 rounded" />
                <Skeleton className="h-5 min-w-0 flex-1" />
              </li>
            </ul>
          </div>

          <div className="title-wrapper">
            <Skeleton className="title-large h-[2.6rem] w-56" />
          </div>

          <div className="slider-list movie-detail-slider">
            <div className="slider-inner">
              <Skeleton className="video-card" />
              <Skeleton className="video-card" />
            </div>
          </div>
        </div>
      </div>

      <MovieSectionSkeleton />
    </>
  );
}
