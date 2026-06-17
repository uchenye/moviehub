import { Link } from "react-router-dom";
import type { Movie } from "../../../shared/types/movie";

interface MovieCardProps {
  movie: Movie;
}

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({
  movie,
}: MovieCardProps) {
  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group block overflow-hidden rounded-xl bg-slate-900 transition hover:bg-slate-800"
    >
      <img
        src={`${IMAGE_BASE_URL}${movie.poster_path}`}
        alt={movie.title}
        className="aspect-[2/3] w-full object-cover transition duration-300 group-hover:scale-105"
      />

      <div className="p-4">
        <h3 className="truncate font-semibold text-white">
          {movie.title}
        </h3>

        <div className="mt-2 flex items-center justify-between text-sm text-slate-400">
          <span>
            {movie.release_date?.split("-")[0] || "N/A"}
          </span>

          <span>
            ⭐ {movie.vote_average.toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  );
}