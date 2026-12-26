import { getMovieCredits } from '@/app/lib/tmdb/endpoints';
import MovieCastItem from './movie-cast-item';

import GridSection from '../shared/grid-section';

export default async function MovieCast({ movie_id }: { movie_id: string }) {
  const response = await getMovieCredits(movie_id);
  const casts = response
    ? response.cast.sort((a, b) => a.order - b.order).slice(0, 5)
    : [];

  return (
    <GridSection
      title='В главных ролях'
      hrefTitle='Показать всех'
      href={`/movies/${movie_id}/casts`}
      renderArray={casts}
      renderItem={cast => <MovieCastItem {...cast} />}
    />
  );
}
