import { useParams } from "react-router-dom";

import MovieGrid from "../../movies/components/MovieGrid";
import SectionHeader from "../../movies/components/SectionHeader";

import Loader from "../../../shared/components/Loader";
import ErrorState from "../../../shared/components/ErrorState";

import { useMovieDetails } from "../hooks/useMovieDetails";

const IMAGE_BASE_URL =
  "https://image.tmdb.org/t/p/w500";

export default function MovieDetailsPage() {
  const { id } = useParams();

  const {
    movieQuery,
    recommendationsQuery,
  } = useMovieDetails(id ?? "");

  if (movieQuery.isLoading) {
    return <Loader />;
  }

  if (movieQuery.isError) {
    return (
      <ErrorState message="Failed to load movie details." />
    );
  }

  const movie = movieQuery.data;

  if (!movie) return null;

  return (
    <div className="mx-auto max-w-7xl p-6">
      <div className="grid gap-8 md:grid-cols-[320px_1fr]">
        {/* Poster */}
        <div>
          <img
            src={`${IMAGE_BASE_URL}${movie.poster_path}`}
            alt={movie.title}
            className="w-full rounded-2xl shadow-lg"
          />
        </div>

        {/* Details */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900">
            {movie.title}
          </h1>

          {movie.tagline && (
            <p className="mt-2 italic text-gray-500">
              {movie.tagline}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            {movie.genres?.map((genre) => (
              <span
                key={genre.id}
                className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700"
              >
                {genre.name}
              </span>
            ))}
          </div>

          <p className="mt-6 text-gray-600">
            {movie.overview}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoCard
              label="Rating"
              value={movie.vote_average.toFixed(1)}
            />

            <InfoCard
              label="Runtime"
              value={`${movie.runtime ?? "N/A"} mins`}
            />

            <InfoCard
              label="Release Date"
              value={movie.release_date}
            />

            <InfoCard
              label="Language"
              value={movie.original_language?.toUpperCase()}
            />
          </div>
        </div>
      </div>

      {/* Recommendations */}
      {recommendationsQuery.data &&
        recommendationsQuery.data.length > 0 && (
          <section className="mt-12">
            <SectionHeader title="Recommended Movies" />

            <MovieGrid
              movies={recommendationsQuery.data.slice(
                0,
                8
              )}
            />
          </section>
        )}
    </div>
  );
}

interface InfoCardProps {
  label: string;
  value?: string | number;
}

function InfoCard({
  label,
  value,
}: InfoCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <p className="text-sm text-gray-500">
        {label}
      </p>

      <p className="mt-1 font-semibold text-gray-900">
        {value ?? "N/A"}
      </p>
    </div>
  );
}