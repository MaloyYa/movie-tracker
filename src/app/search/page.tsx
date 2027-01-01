import { Suspense } from 'react';

import { SearchBar } from '../_components/shared/search-bar';
import { searchFilmByName } from '../lib/tmdb/endpoints';
import { SkeletonMovieGrid } from '../_components/shared/skeletons';
import { MovieGrid } from '../_components/shared/movie-grid';
import { MovieCard } from '../_components/shared/movie-card';

type SearchProps = {
  searchParams: Promise<{ q: string }>;
};
export default async function SearchPage({ searchParams }: SearchProps) {
  const filmName = (await searchParams).q;
  const movies = await searchFilmByName(filmName);

  return (
    <>
      <SearchBar className='w-full mb-5' />
      {movies?.length ? (
        <Suspense fallback={<SkeletonMovieGrid />}>
          <p className='self-start px-5 text-2xl mb-5'>
            <strong>Total films:</strong> {movies.length}
          </p>
          <MovieGrid movies={movies} CardComponent={MovieCard} />
        </Suspense>
      ) : (
        <h2 className='h-min text-2xl font-black text-(--foreground) my-auto'>
          Film not found
        </h2>
      )}
    </>
  );
}
