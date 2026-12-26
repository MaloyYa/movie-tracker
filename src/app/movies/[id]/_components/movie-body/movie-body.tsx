import MovieInfo from './movie-info';
import MovieRating from './movie-rating';

interface MovieBodyProps {
  overview: string;
  origin_country: Array<string>;
  status: string;
  runtime: number;
  release_date: string;
  original_title: string;
  vote_count: number;
  vote_average: number;
}
export default function MovieBody({
  overview,
  origin_country,
  status,
  runtime,
  release_date,
  original_title,
  vote_average,
  vote_count
}: MovieBodyProps) {
  return (
    <section className='flex w-full flex-col md:flex-row justify-between px-[3%] md:gap-10 items-start bg-(--background)'>
      <MovieInfo
        overview={overview}
        origin_country={origin_country}
        status={status}
        runtime={runtime}
        release_date={release_date}
      />
      <MovieRating
        original_title={original_title}
        vote_average={vote_average}
        vote_count={vote_count}
      />
    </section>
  );
}
