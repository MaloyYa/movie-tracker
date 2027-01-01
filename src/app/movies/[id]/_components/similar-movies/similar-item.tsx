import { TMDB_IMAGE_BASE_URL } from '@/app/constants';
import type { SimilarMovie } from '@/app/lib/tmdb/types';
import { Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function SimilarMovieItem({
  id,
  vote_average,
  release_date,
  title,
  poster_path
}: SimilarMovie) {
  return (
    <Link
      href={`/movies/${id}`}
      className='w-full flex flex-col gap-3 pb-3 rounded-lg border border-(--border) shadow-sm hover:bg-(--surface-hover) transition-colors duration-300 overflow-hidden'
    >
      <Image
        src={`${TMDB_IMAGE_BASE_URL}${poster_path}`}
        width={200}
        height={180}
        alt={title}
        className='rounded-t-md w-full object-cover hover:scale-105 transition-transform duration-300 h-80'
      />
      <h4 className='font-semibold pl-2 line-clamp-2'>{title}</h4>
      <div className='flex w-1/2 justify-between pl-2 mt-auto'>
        <div className='flex gap-2 items-center'>
          <Star className='size-5 stroke-(--accent) fill-(--accent)' />
          <p className='font-medium text-(--foreground)'>
            {vote_average.toFixed(1)}
          </p>
        </div>
        <span className='text-(--muted)'>|</span>
        <p className='text-(--muted)'>{new Date(release_date).getFullYear()}</p>
      </div>
    </Link>
  );
}
