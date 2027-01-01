import { getSimilarMovies } from '@/app/lib/tmdb/endpoints';
import GridSection from '../shared/grid-section';

import SimilarMovieItem from './similar-item';

export default async function SimilarMovies({
  movie_id
}: {
  movie_id: string;
}) {
  const response = await getSimilarMovies(movie_id);
  const similars = response?.results ?? [];

  if (similars)
    return (
      <GridSection
        title='Похожие фильмы'
        hrefTitle='Показать все'
        href={`/movies/${movie_id}/similar`}
        renderArray={similars.slice(0, 5)}
        renderItem={similar => <SimilarMovieItem {...similar} />}
      />
    );
}
