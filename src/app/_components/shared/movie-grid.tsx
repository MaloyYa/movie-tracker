import { Film } from '@/app/lib/tmdb/types';
import clsx from 'clsx';

import type { ComponentType } from 'react';

interface MovieGridProps {
  movies: Film[];
  CardComponent: ComponentType<Film>;
  className?: string;
}
export const MovieGrid = ({
  movies,
  CardComponent,
  className
}: MovieGridProps) => {
  return (
    <section className={clsx(['flex-1 w-full mb-5 md:mb-10', className])}>
      <ul className='grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-4 bg-(--background) min-h-40 justify-between h-full'>
        {movies &&
          movies.map(movie => <CardComponent key={movie.id} {...movie} />)}
      </ul>
    </section>
  );
};
