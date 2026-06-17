import { useQuery } from "@tanstack/react-query";
import {
  getMovieDetails,
  getRecommendations,
} from "../api/movie-details-api";

export const useMovieDetails = (
  movieId: string
) => {
  const movieQuery = useQuery({
    queryKey: ["movie", movieId],
    queryFn: () =>
      getMovieDetails(movieId),
  });

  const recommendationsQuery = useQuery({
    queryKey: [
      "recommendations",
      movieId,
    ],
    queryFn: () =>
      getRecommendations(movieId),
  });

  return {
    movieQuery,
    recommendationsQuery,
  };
};