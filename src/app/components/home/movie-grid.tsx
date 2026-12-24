import { Film } from "@/app/lib/tmdb/types";
import { MovieCard } from "./movie-card";

export const MovieGrid = ({ movies }: { movies: Film[] }) => {
  return (
    <section className="flex flex-col gap-2.5 w-full mb-5 md:mb-10">
      <ul className="grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-4 bg-(--background) min-h-40">
        {movies &&
          movies.map((movie) => <MovieCard key={movie.id} {...movie} />)}
      </ul>
    </section>
  );
};
