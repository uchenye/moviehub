import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import MovieGrid from "../../movies/components/MovieGrid";

import Loader from "../../../shared/components/Loader";
import ErrorState from "../../../shared/components/ErrorState";
import EmptyState from "../../../shared/components/EmptyState";

import useDebounce from "../../../shared/hooks/useDebounce";
import { useSearchMovies } from "../hooks/useSearchMovies";

export default function SearchPage() {
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(
    searchParams.get("query") ?? ""
  );

  const [year, setYear] = useState("");
  const [rating, setRating] = useState("");

  const debouncedQuery = useDebounce(query);

  const {
    data,
    isLoading,
    isError,
  } = useSearchMovies({
    query: debouncedQuery,
    year,
    rating,
  });

  const clearFilters = () => {
    setQuery("");
    setYear("");
    setRating("");
  };

  return (
    <div className="mx-auto max-w-7xl p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Search Movies
        </h1>

        <p className="mt-2 text-gray-500">
          Find movies by title, year, or rating.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-4 rounded-2xl border border-gray-200 bg-white p-4">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
          className="min-w-[250px] flex-1 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
        />

        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) =>
            setYear(e.target.value)
          }
          className="w-32 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
        />

        <select
          value={rating}
          onChange={(e) =>
            setRating(e.target.value)
          }
          className="w-32 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
        >
          <option value="">
            Rating
          </option>

          <option value="5">
            5+
          </option>

          <option value="7">
            7+
          </option>

          <option value="8">
            8+
          </option>
        </select>

        <button
          onClick={clearFilters}
          className="rounded-lg bg-red-500 px-4 py-3 font-medium text-white hover:bg-red-600"
        >
          Clear Filters
        </button>
      </div>

      {isLoading && <Loader />}

      {isError && (
        <ErrorState message="Failed to search movies." />
      )}

      {!isLoading &&
        !isError &&
        debouncedQuery &&
        data?.length === 0 && (
          <EmptyState message="No movies found." />
        )}

      {!isLoading &&
        !isError &&
        data &&
        data.length > 0 && (
          <MovieGrid movies={data} />
        )}
    </div>
  );
}