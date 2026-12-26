import { StarIcon } from "lucide-react";

interface MovieRatingProps {
  vote_average: number;
  vote_count: number;
  original_title: string;
}
export default function MovieRating({
  original_title,
  vote_average,
  vote_count,
}: MovieRatingProps) {
  return (
    <div className="self-start md:flex-1 w-full  border border-(--border)  p-5 rounded-lg flex flex-col gap-2.5 bg-zinc-900 shadow-(--shadow) text-(--muted) mb-5 md:mb-10">
      <p className="font-semibold text-lg md:text-2xl text-(--foreground)">
        Рейтинг
      </p>
      {/*средняя оценка и количество оценок*/}
      <div>
        <div className="flex gap-1 rating items-center pr-2">
          <StarIcon className="size-6 md:size-8 fill-(--accent) stroke-(--accent)" />
          <p className="text-(--accent) text-lg md:text-2xl flex items-center gap-2">
            {vote_average.toFixed(1)}{" "}
            <span className="text-(--muted) text-sm md:text-base"> / 10</span>
          </p>
        </div>
        <p className="text">Оценок: {vote_count}</p>
      </div>
      <hr className="text-(--muted) w-full" />
      <div>
        <h4 className="text-(--foreground)">Оригинальное название</h4>
        <p>{original_title}</p>
      </div>
    </div>
  );
}
