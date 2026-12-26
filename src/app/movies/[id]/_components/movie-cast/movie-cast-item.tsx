import { MovieCastMember } from '@/app/lib/tmdb/types';
import Image from 'next/image';
import Link from 'next/link';

// TODO: передалать линк в /people/id
export default function MovieCastItem({
  name,
  id,
  profile_path,
  character
}: MovieCastMember) {
  return (
    <Link
      href={`/people/${id}`}
      className='flex flex-col gap-3 pb-3 rounded-lg border border-(--border) shadow-sm hover:bg-(--surface-hover) transition-colors duration-300 overflow-hidden'
    >
      <Image
        width={200}
        height={180}
        src={`https://image.tmdb.org/t/p/h632/${profile_path}`}
        alt={name}
        className='w-full max-h-50 transition-transform duration-300 ease-in-out hover:scale-105 rounded-lg'
      />
      <div className='flex flex-col w-full pl-3'>
        <h5 className='text-(--foreground) font-bold text-base md:text-lg'>
          {name}
        </h5>
        <p className='text-(--foreground-subtle)'>{character}</p>
      </div>
    </Link>
  );
}
