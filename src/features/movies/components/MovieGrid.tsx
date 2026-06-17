import type { Movie } from "../../../shared/types/movie";
import MovieCard from "./MovieCard";

interface MovieGridProps {
  movies: Movie[];
}

export default function MovieGrid({
  movies,
}: MovieGridProps) {
  return (
    <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-none">
      {movies.map((movie) => (
        <div
          key={movie.id}
          className="w-70 flex-shrink-0"
        >
          <MovieCard movie={movie} />
        </div>
      ))}
    </div>
  );
}