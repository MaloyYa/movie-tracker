import { Suspense } from 'react';

import { MovieHero, MovieToolbar, Pagination, SortTools } from './_components';

import { getDiscoverMovies } from '../lib/tmdb/endpoints';
import { MovieGrid } from '../_components/shared/movie-grid';
import { MovieCard } from '../_components/shared/movie-card';
import { SkeletonMovieGrid } from '../_components/shared/skeletons';

interface MoviePageProps {
  searchParams: Promise<{
    sort_by?: string;
    page?: string;
  }>;
}
export default async function MoviePage({ searchParams }: MoviePageProps) {
  const params = await searchParams;
  const page = params.page ? parseInt(params.page) : 1;
  const response = await getDiscoverMovies(params);

  const movies = response?.results ?? [];
  const totalPages = response?.total_pages ?? 0;

  return (
    <main className='w-full flex flex-col flex-1 my-5'>
      <MovieHero />

      <section className='flex-1 h-full grid grid-cols-1 gap-5 md:grid-rows-1 lg:grid-cols-[1fr_4fr] px-5 '>
        <MovieToolbar isOpen={true} />
        <Suspense fallback={<SkeletonMovieGrid />}>
          <div className='flex-1 flex-col gap-5'>
            <SortTools />
            <MovieGrid
              CardComponent={MovieCard}
              movies={movies ?? []}
              className='min-h-screen bg-(--background) flex-1'
            />
          </div>
        </Suspense>
      </section>
      <Pagination currentPage={page} totalPages={totalPages} />
    </main>
  );
}
