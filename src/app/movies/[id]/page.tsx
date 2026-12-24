import { FilmHero } from '@/app/components/movies/[id]';

import { TMDB_IMAGE_BASE_URL } from '@/app/components/shared/constants';
import { getFilmById } from '@/app/lib/tmdb/endpoints';
import { ArrowLeft } from 'lucide-react';

import Image from 'next/image';
import Link from 'next/link';
export default async function Page(props: PageProps<'/movies/[id]'>) {
  const { id } = await props.params;
  const {
    title,
    poster_path,
    original_title,
    release_date,
    vote_average,
    runtime,
    genres,
    ...other
  } = await getFilmById(id);
  console.log(other);

  return (
    <div className=' flex-1 relative w-full  justify-self-start p-2'>
      <Image
        src={`${TMDB_IMAGE_BASE_URL}${poster_path}`}
        alt={title}
        sizes='100vw'
        fill
        className=' items-center opacity-35 rounded-lg object-center -z-10 w-full border-(--border-subtle)'
      />
      <Link
        href='/movies'
        className='p-2 hidden md:block rounded-md text-(--foreground-secondary) bg-transparent hover:text-(--foreground) transition-transform duration-300'
      >
        <div className='flex gap-2'>
          <ArrowLeft />
          <p className='font-bold'>Вернуться к каталогу</p>
        </div>
      </Link>

      <FilmHero
        genres={genres}
        title={title}
        original_title={original_title}
        poster_path={poster_path}
        release_date={release_date}
        runtime={runtime}
        vote_average={vote_average}
      />
    </div>
  );
}
