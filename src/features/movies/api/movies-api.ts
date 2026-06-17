

import { api } from "../../../shared/api/axios";
import type { MoviesResponse } from "../../../shared/types/movie";

export const getMovies = async (
  category: string
) => {
  const { data } =
    await api.get<MoviesResponse>(
      `/movie/${category}`
    );

  return data.results;
};