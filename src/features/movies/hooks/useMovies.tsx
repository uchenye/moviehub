import { useQuery } from "@tanstack/react-query";
import { getMovies } from "../api/movies-api";

export const useMovies = (
  category: "popular" | "top_rated" | "now_playing"
) => {
  return useQuery({
    queryKey: ["movies", category],
    queryFn: () => getMovies(category),
  });
};