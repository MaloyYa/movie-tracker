import { tmdbFetch } from './client';
import { PopularMoviesResponse } from './types';

export async function getPopular() {
    const response = await tmdbFetch<PopularMoviesResponse>('/movie/popular?language=ru-RU&page=1');
    return response.results;
}
