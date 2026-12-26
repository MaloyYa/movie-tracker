import { TMDB_IMAGE_BASE_URL } from '@/app/constants';
import { getFilmById } from '@/app/lib/tmdb/endpoints';
import { ArrowLeft } from 'lucide-react';

import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { MovieHero } from './_components/movie-hero';
import MovieBody from './_components/movie-body/movie-body';
import { Suspense } from 'react';

import { MovieCast } from './_components/movie-cast';
import {
  MovieCastSkeleton,
  SimilarMoviesSkeleton
} from './_components/skeletons';
import { SimilarMovies } from './_components/similar-movies';

export default async function Page(props: PageProps<'/movies/[id]'>) {
  const { id } = await props.params;

  const film = await getFilmById(id);
  if (!film) notFound();
  const {
    title,
    poster_path,
    original_title,
    release_date,
    vote_average,
    runtime,
    genres,
    overview,
    origin_country,
    status,
    vote_count
  } = film;

  return (
    <>
      <div className=' flex-1 relative w-full  justify-self-start p-2 mb-5 md:mb-10'>
        <Image
          src={`${TMDB_IMAGE_BASE_URL}${poster_path}`}
          alt={title}
          sizes='100vw'
          fill
          className=' items-center opacity-35 rounded-lg object-center -z-10 w-full border-(--border-subtle)'
        />
        <Link
          href='/movies'
          className='p-2  block rounded-md text-(--foreground-secondary) bg-transparent hover:text-(--foreground) transition-transform duration-300 mb-5 md:mb-10'
        >
          <div className='flex gap-2'>
            <ArrowLeft />
            <p className='font-bold'>Вернуться к каталогу</p>
          </div>
        </Link>

        <MovieHero
          genres={genres}
          title={title}
          original_title={original_title}
          poster_path={poster_path}
          release_date={release_date}
          runtime={runtime}
          vote_average={vote_average}
        />
      </div>
      <MovieBody
        overview={overview}
        origin_country={origin_country}
        status={status}
        runtime={runtime}
        release_date={release_date}
        original_title={original_title}
        vote_count={vote_count}
        vote_average={vote_average}
      />
      <Suspense fallback={<MovieCastSkeleton />}>
        <MovieCast movie_id={id} />
      </Suspense>
      <Suspense fallback={<SimilarMoviesSkeleton />}>
        <SimilarMovies movie_id={id} />
      </Suspense>
    </>
  );
}
