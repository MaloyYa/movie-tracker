import { Suspense } from 'react';
import Hero from './_components/hero';
import { SkeletonMovieGrid } from '../_components/shared/skeletons';
import PopularMovies from './_components/popular-movies';

export default function Home() {
  return (
    <main className='bg-(--background) flex  flex-1 flex-col py-6 gap-5.5 w-full'>
      <Hero />
      <Suspense fallback={<SkeletonMovieGrid />}>
        <PopularMovies />
      </Suspense>
    </main>
  );
}
