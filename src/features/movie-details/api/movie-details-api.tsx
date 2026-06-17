import { api } from "../../../shared/api/axios";
import type { Movie ,MoviesResponse, } from "../../../shared/types/movie";

export const getMovieDetails = async (
  movieId: string
) => {
  const { data } = await api.get<Movie>(
    `/movie/${movieId}`
  );

  return data;
};


export const getRecommendations = async (
  movieId: string
): Promise<Movie[]> => {
  const { data } =
    await api.get<MoviesResponse>(
      `/movie/${movieId}/recommendations`
    );

  return data.results;
};