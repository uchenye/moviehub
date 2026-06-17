import { useQuery } from "@tanstack/react-query";

import { searchMovies } from "../api/search-api";

interface SearchParams {
  query: string;
  year?: string;
  rating?: string;
}

export const useSearchMovies = ({
  query,
  year,
  rating,
}: SearchParams) => {
  return useQuery({
    queryKey: [
      "search-movies",
      query,
      year,
      rating,
    ],
    queryFn: () =>
      searchMovies({
        query,
        year,
        rating,
      }),
    enabled: query.trim().length > 0,
  });
};