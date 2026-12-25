import FilmInfo from './film-info';
import FilmRating from './film-rating';

interface FilmBodyProps {
  overview: string;
  origin_country: Array<string>;
  status: string;
  runtime: number;
  release_date: string;
  original_title: string;
  vote_count: number;
  vote_average: number;
}
export default function FilmBody({
  overview,
  origin_country,
  status,
  runtime,
  release_date,
  original_title,
  vote_average,
  vote_count
}: FilmBodyProps) {
  return (
    <section className='flex w-full flex-col md:flex-row justify-between px-[3%] md:gap-10 items-start bg-(--background)'>
      <FilmInfo
        overview={overview}
        origin_country={origin_country}
        status={status}
        runtime={runtime}
        release_date={release_date}
      />
      <FilmRating
        original_title={original_title}
        vote_average={vote_average}
        vote_count={vote_count}
      />
    </section>
  );
}
