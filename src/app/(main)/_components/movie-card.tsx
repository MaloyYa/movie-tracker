import { TMDB_IMAGE_BASE_URL } from "@/app/constants";
import { Film } from "@/app/lib/tmdb/types";
import { Clapperboard, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const MovieCard = ({
  id,
  poster_path,
  release_date,
  title,
  vote_average,
}: Film) => {
  const releaseYear = release_date ? new Date(release_date).getFullYear() : "";
  return (
    <Link
      href={`/movies/${id}`}
      className="flex flex-col gap-2.5 w-full h-full bg-black rounded-lg pb-3"
    >
      {poster_path ? (
        <Image
          src={`${TMDB_IMAGE_BASE_URL}${poster_path}`}
          alt={title}
          width={300}
          height={450}
          loading="eager"
          className="rounded-lg object-cover w-full border-(--border-subtle)"
        />
      ) : (
        <div className="aspect-2/3 w-full rounded-lg bg-(--surface) flex items-center justify-center">
          <Clapperboard className="size-12 text-(--muted)" />
        </div>
      )}

      <div className="flex flex-col flex-1 justify-between gap-4 w-full px-2 lg:px-5 mt-auto">
        <h3 className="text-(--foreground) text-base md:text-xl font-black line-clamp-1 md:line-clamp-2">
          {title}
        </h3>
        <div className="flex items-center gap-3">
          {releaseYear && (
            <p className="text-(--foreground-muted) font-semibold text-base md:text-xl antialiased">
              {releaseYear}
            </p>
          )}
          <span className="text-3xl">·</span>
          <div className="flex gap-1 rating items-center pr-2">
            <StarIcon className="size-4 md:size-6 fill-(--accent) stroke-(--accent)" />
            <p className="text-(--accent) text-base md:text-lg">
              {vote_average.toFixed(1)}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};
