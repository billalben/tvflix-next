import Image from "next/image";
import { Star } from "lucide-react";
import { IMAGE_SIZES, tmdbImageUrl } from "@/lib/constants";
import type { Movie, MovieDetail } from "@/lib/types/tmdb";
import {
  filterYoutubeTrailers,
  getCastNames,
  getCertification,
  getDirectorNames,
} from "@/lib/types/tmdb";
import { MovieSection } from "@/components/movies/MovieSection";

type MovieDetailViewProps = {
  movie: MovieDetail;
  recommendations: Movie[];
};

export function MovieDetailView({
  movie,
  recommendations,
}: MovieDetailViewProps) {
  const {
    title,
    backdrop_path,
    poster_path,
    vote_average,
    runtime,
    release_date,
    genres,
    overview,
    credits,
    videos,
  } = movie;

  const backdropUrl = tmdbImageUrl(
    backdrop_path ?? poster_path,
    IMAGE_SIZES.backdrop,
  );
  const posterUrl = tmdbImageUrl(poster_path, IMAGE_SIZES.poster);
  const year = release_date?.split("-")[0] ?? "";
  const certification = getCertification(movie);
  const genreStr = genres?.map((g) => g.name).join(", ") ?? "";
  const trailers = filterYoutubeTrailers(videos?.results ?? []);

  return (
    <>
      <div className="movie-detail">
        <div
          className="backdrop-image"
          style={
            backdropUrl
              ? { backgroundImage: `url('${backdropUrl}')` }
              : undefined
          }
        />

        <figure className="poster-box movie-poster">
          {posterUrl && (
            <Image
              src={posterUrl}
              alt={`${title} poster`}
              width={342}
              height={513}
              sizes="(min-width: 768px) 300px, 100vw"
              className="h-auto w-full rounded-2xl object-cover"
              priority
            />
          )}
        </figure>

        <div className="detail-box">
          <div className="detail-content">
            <h1 className="heading">{title}</h1>
            <div className="meta-list">
              <div className="meta-item">
                <Star
                  className="size-5 fill-rating text-rating"
                  aria-hidden
                />
                <span>{vote_average.toFixed(1)}</span>
              </div>
              <div className="separator" aria-hidden />
              <div className="meta-item">{runtime} min</div>
              <div className="separator" aria-hidden />
              <div className="meta-item">{year}</div>
              <div className="meta-item card-badge">{certification}</div>
            </div>
            <p className="genre">{genreStr}</p>
            <p className="overview">{overview}</p>
            <ul className="detail-list">
              <li className="list-item">
                <p className="list-name">Starring</p>
                <p>{getCastNames(credits?.cast ?? [])}</p>
              </li>
              <li className="list-item">
                <p className="list-name">Directed By</p>
                <p>{getDirectorNames(credits?.crew ?? [])}</p>
              </li>
            </ul>
          </div>

          {trailers.length > 0 && (
            <>
              <div className="title-wrapper">
                <h3 className="title-large">Trailers and Clips</h3>
              </div>
              <div className="slider-list movie-detail-slider">
                <div className="slider-inner">
                  {trailers.map((video) => (
                    <div key={video.key} className="video-card">
                      <iframe
                        width="500"
                        height="294"
                        src={`https://www.youtube.com/embed/${video.key}?theme=dark&color=white&rel=0`}
                        title={video.name}
                        allowFullScreen
                        loading="lazy"
                        className="h-full w-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {recommendations.length > 0 && (
        <MovieSection title="You May Also Like" movies={recommendations} />
      )}
    </>
  );
}
