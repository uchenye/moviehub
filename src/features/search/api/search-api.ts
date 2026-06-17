import { api } from "../../../shared/api/axios";
import type {
  Movie,
  MoviesResponse,
} from "../../../shared/types/movie";

interface SearchParams {
  query: string;
  year?: string;
  rating?: string;
}

export const searchMovies = async ({
  query,
  year,
  rating,
}: SearchParams): Promise<Movie[]> => {
  const { data } =
    await api.get<MoviesResponse>(
      "/search/movie",
      {
        params: {
          query,
        },
      }
    );

  let results = data.results;

  if (year) {
    results = results.filter(
      (movie) =>
        movie.release_date?.split("-")[0] ===
        year
    );
  }

  if (rating) {
    results = results.filter(
      (movie) =>
        movie.vote_average >= Number(rating)
    );
  }

  return results;
};