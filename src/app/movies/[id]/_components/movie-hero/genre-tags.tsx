import { Genre } from "@/app/types";

interface GenreTagsProps {
  genres: Genre[];
}

export default function GenreTags({ genres }: GenreTagsProps) {
  return (
    <ul className="flex gap-3 mb-5 md:mb-10 flex-wrap">
      {genres.length &&
        genres.map((genre) => (
          <li
            key={genre.id}
            className="bg-[#292B31] opacity-75 text-(--foreground) px-4 py-1 font-semibold capitalize rounded-full"
          >
            {genre.name}
          </li>
        ))}
    </ul>
  );
}
