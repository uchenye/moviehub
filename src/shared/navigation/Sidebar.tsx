import { useState } from "react";
import { HiHome } from "react-icons/hi2";

export default function Sidebar() {
  const [active, setActive] =
    useState("home");

  const handleClick = (
    sectionId: string
  ) => {
    setActive(sectionId);

    document
      .getElementById(sectionId)
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <aside className="sticky top-0 h-screen w-64 border-r border-gray-200 bg-white p-6">
      <h1 className="mb-10 text-2xl font-bold">
        MovieHub
      </h1>

      <nav className="space-y-3">
        <button
          onClick={() =>
            handleClick("home")
          }
          className={`flex w-full items-center gap-3 rounded-lg p-3 ${
            active === "home"
              ? "bg-blue-100 text-blue-600"
              : "hover:bg-gray-100"
          }`}
        >
          <HiHome size={20} />
          Home
        </button>

        <button
          onClick={() =>
            handleClick("popular")
          }
          className={`w-full rounded-lg p-3 text-left ${
            active === "popular"
              ? "bg-blue-100 text-blue-600"
              : "hover:bg-gray-100"
          }`}
        >
          Popular
        </button>

        <button
          onClick={() =>
            handleClick("top-rated")
          }
          className={`w-full rounded-lg p-3 text-left ${
            active === "top-rated"
              ? "bg-blue-100 text-blue-600"
              : "hover:bg-gray-100"
          }`}
        >
          Top Rated
        </button>
      </nav>
    </aside>
  );
}