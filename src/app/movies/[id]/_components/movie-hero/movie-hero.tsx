import Image from "next/image";

import MovieTitle from "./movie-title";
import MovieBio from "./movie-bio";
import GenreTags from "./genre-tags";
import { Genre } from "@/app/types";
import { Bookmark } from "lucide-react";
import { TMDB_IMAGE_BASE_URL } from "@/app/constants";

interface MovieHeroProps {
  poster_path: string;
  title: string;
  original_title: string;
  release_date: string;
  vote_average: number;
  runtime: number;
  genres: Genre[];
}
export default async function MovieHero(props: MovieHeroProps) {
  const {
    genres,
    original_title,
    poster_path,
    release_date,
    title,
    vote_average,
    runtime,
  } = props;
  return (
    <section className=" flex gap-8 w-full mx-4 md:mx-[2.5%] lg:mx-[5%]">
      <Image
        src={`${TMDB_IMAGE_BASE_URL}${poster_path}`}
        alt={title}
        width="260"
        height="400"
        className="rounded-2xl hidden md:block"
      />
      <div className="flex flex-col pb-3">
        <MovieTitle title={title} original_title={original_title} />
        <MovieBio
          release_date={release_date}
          vote_average={vote_average}
          runtime={runtime}
        />
        <GenreTags genres={genres} />
        <form action="" className="mt-auto">
          <button
            type="submit"
            className="flex items-center gap-2 bg-(--accent) hover:bg-(--accent-hover) p-2 rounded-md cursor-pointer  transition-colors duration-500 text-(--accent-foreground) shadow-md"
          >
            <Bookmark />
            <strong>Добавить в избранное</strong>
          </button>
        </form>
      </div>
    </section>
  );
}
