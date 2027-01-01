import { MovieDetails } from './movie-details';

interface MovieInfoProps {
  overview: string;
  origin_country: Array<string>;
  status: string;
  runtime: number;
  release_date: string;
}
export default function MovieInfo({
  overview,
  origin_country,
  status,
  runtime,
  release_date
}: MovieInfoProps) {
  const countries = origin_country.join(',');
  const dayRelease = new Date(release_date)
    .getDate()
    .toString()
    .padStart(2, '0');
  const monthRelease = new Date(release_date)
    .getMonth()
    .toString()
    .padStart(2, '0');
  const yearRelease = new Date(release_date)
    .getFullYear()
    .toString()
    .padStart(2, '0');
  const formattedDate =
    dayRelease && monthRelease && yearRelease
      ? [dayRelease, monthRelease, yearRelease].join('.')
      : 'Неизвестно';

  return (
    <div className='flex flex-col md:flex-3 mb-5'>
      <div className='flex  text-(--foreground-secondary) flex-col gap-4 mb-4'>
        <h3 className='text-3xl font-black'>О фильме</h3>
        <p className='indent-8 text-lg font-medium text-justify px-2'>
          {overview}
        </p>
      </div>
      <hr className='text-(--foreground-secondary) mb-4 font-bold' />
      <MovieDetails
        countries={countries}
        dateRelease={formattedDate}
        runtime={runtime}
        status={status}
      />
      <hr className='text-(--foreground) w-full md:hidden' />
    </div>
  );
}
