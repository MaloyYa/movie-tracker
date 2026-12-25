import { FilmDetail } from '@/app/types/film';
import { tmdbFetch } from './client';
import { MoviesResponse } from './types';

// const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export async function getPopular() {
  const response = await tmdbFetch<MoviesResponse>(
    '/movie/popular?language=ru-RU&page=1'
  );
  if (!response) {
    return [];
  }

  return response.results;
}
export async function searchFilmByName(movieName: string) {
  const url = `/search/movie?query=${movieName}&language=ru-RU`;

  const response = await tmdbFetch<MoviesResponse | null>(url);
  return response?.results;
}
export async function getFilmById(movie_id: string) {
  const url = `/movie/${movie_id}?language=ru-RU`;
  const response = await tmdbFetch<FilmDetail>(url);
  return response;
}
