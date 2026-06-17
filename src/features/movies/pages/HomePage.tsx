import HomeHeader from "../components/HomeHeader";
import MovieGrid from "../components/MovieGrid";
import SectionHeader from "../components/SectionHeader";
import { useMovies } from "../hooks/useMovies";

import Loader from "../../../shared/components/Loader";
import ErrorState from "../../../shared/components/ErrorState";
import EmptyState from "../../../shared/components/EmptyState";

export default function HomePage() {
  const nowPlaying = useMovies("now_playing");
  const popular = useMovies("popular");
  const topRated = useMovies("top_rated");

  const renderSection = (
    id: string,
    title: string,
    query: typeof popular
  ) => {
    return (
      <section
        id={id}
        className="mb-12 scroll-mt-8"
      >
        <SectionHeader title={title} />

        {query.isLoading && <Loader />}

        {query.isError && (
          <ErrorState
            message={`Failed to load ${title}.`}
          />
        )}

        {!query.isLoading &&
          !query.isError &&
          query.data?.length === 0 && (
            <EmptyState />
          )}

        {!query.isLoading &&
          !query.isError &&
          query.data &&
          query.data.length > 0 && (
            <MovieGrid movies={query.data} />
          )}
      </section>
    );
  };

  return (
    <div>
      <section id="home">
        <HomeHeader />
      </section>

      {renderSection(
        "now-playing",
        "Now Playing",
        nowPlaying
      )}

      {renderSection(
        "popular",
        "Popular Movies",
        popular
      )}

      {renderSection(
        "top-rated",
        "Top Rated Movies",
        topRated
      )}

      
    </div>
  );
}