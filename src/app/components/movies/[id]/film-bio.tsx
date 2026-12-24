import { CalendarDays, Clock4, Star } from 'lucide-react';

interface FilmBioProps {
  vote_average: number;
  release_date: string;
  runtime: number;
}

export default function FilmBio({
  vote_average,
  release_date,
  runtime
}: FilmBioProps) {
  const dateRelease = new Date(release_date).getFullYear();
  return (
    <div className='flex gap-6 flex-col md:flex-row mb-4'>
      <div className='flex gap-2 items-center'>
        <Star className='fill-(--accent) stroke-(--accent)' />
        <p>
          {' '}
          <em className='flex items-center'>
            <strong className='text-lg md:text-2xl lg:text-3xl mr-2'>
              {vote_average.toFixed(1)}
            </strong>
            <span className='text-sm md:text-base text-(--muted) font-bold'>
              / 10.0
            </span>
          </em>
        </p>
      </div>
      <div className='flex gap-2 items-center'>
        <CalendarDays />
        <p className='text-lg md:text-xl'>
          <strong>{dateRelease}</strong>
        </p>
      </div>
      <div className='flex gap-2 items-center'>
        <Clock4 />
        <p className='text-lg md:text-xl'>
          <strong>{runtime} мин.</strong>
        </p>
      </div>
    </div>
  );
}
