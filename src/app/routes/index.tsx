import { Routes, Route } from "react-router-dom";

import AppLayout from "../../shared/layouts/AppLayout";

import HomePage from "../../features/movies/pages/HomePage";
import SearchPage from "../../features/search/pages/SearchPage";
import MovieDetailsPage from "../../features/movie-details/pages/MovieDetailsPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
      </Route>

      <Route
        path="/search"
        element={<SearchPage />}
      />

      <Route
        path="/movie/:id"
        element={<MovieDetailsPage />}
      />
    </Routes>
  );
}