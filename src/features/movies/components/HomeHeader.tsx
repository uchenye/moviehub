import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { HiMagnifyingGlass } from "react-icons/hi2";

export default function HomeHeader() {
  const navigate = useNavigate();

  const [search, setSearch] =
    useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(
      `/search?query=${encodeURIComponent(
        search
      )}`
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8"
    >
      <div className="flex max-w-2xl items-center gap-3">
        <div className="relative flex-1">
          <HiMagnifyingGlass
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search movies..."
            className="
              w-full
              rounded-xl
              border
              border-gray-300
              bg-white
              py-3
              pl-12
              pr-4
              shadow-sm
              outline-none
              transition
              focus:border-blue-500
              focus:ring-2
              focus:ring-blue-100
            "
          />
        </div>

        <button
          type="submit"
          className="
            rounded-xl
            bg-blue-600
            px-6
            py-3
            font-medium
            text-white
            transition
            hover:bg-blue-700
            active:scale-95
          "
        >
          Search
        </button>
      </div>
    </form>
  );
}