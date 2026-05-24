import { BannerSkeleton, MovieSectionSkeleton } from "@/components/ui/Skeleton";

export default function MainLoading() {
  return (
    <>
      <BannerSkeleton />
      <MovieSectionSkeleton />
      <MovieSectionSkeleton />
      <MovieSectionSkeleton />
    </>
  );
}
