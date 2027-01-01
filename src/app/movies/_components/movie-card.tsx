import { TMDB_IMAGE_BASE_URL } from '@/app/constants';
import { Film } from '@/app/lib/tmdb/types';
import { Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function MovieCard({
  title,
  id,
  poster_path,
  release_date,
  vote_average
}: Film) {
  const date_release = isNaN(new Date(release_date).getFullYear())
    ? ''
    : new Date(release_date).getFullYear();
  const avg = vote_average.toFixed(1);
  return (
    <Link
      className='w-full min-h-80 rounded-lg relative'
      href={`/movies/${id}`}
    >
      <Image
        src={`${TMDB_IMAGE_BASE_URL}${poster_path}`}
        alt={title}

        loading='eager'
        fill
        sizes='100%'
        className='rounded-lg object-cover h-full  w-full border-(--border-subtle) text-center align-middle'
      />
      <div className='flex flex-col relative justify-between h-full w-full hover:bg-(--shadow)  transition-colors duration-500 z-10 p-2'>
        <div className='flex w-full justify-between items-center'>
          <div className='flex items-center gap-2 bg-(--surface) rounded-lg p-1'>
            <Star className='size-5 stroke-(--accent) fill-(--accent)' />
            <span className='text-base'>{avg}</span>
          </div>

          {date_release && (
            <p className='p-1 rounded-lg bg-(--surface) '>{date_release}</p>
          )}
        </div>
        <p className='self-center text-lg text-center line-clamp-2'>
          <strong>{title}</strong>
        </p>
      </div>
    </Link>
  );
}
