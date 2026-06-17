export const endpoints = {
  popularMovies: "/movie/popular",
  topRatedMovies: "/movie/top_rated",
  nowPlayingMovies: "/movie/now_playing",
  searchMovies: "/search/movie",

  movieDetails: (id: number | string) =>
    `/movie/${id}`,

  recommendations: (id: number | string) =>
    `/movie/${id}/recommendations`,
};