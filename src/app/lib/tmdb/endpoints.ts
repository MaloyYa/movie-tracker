import { FilmDetail } from '@/app/types/film';
import { tmdbFetch } from './client';
import {
  MovieCastMemberResponse,
  MoviesResponse,
  SimilarMoviesResponse
} from './types';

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
  const filmDetail = await tmdbFetch<FilmDetail>(url);
  return filmDetail;
}

export async function getMovieCredits(movie_id: string) {
  const url = `/movie/${movie_id}/credits?language=ru-RU`;
  const credits = await tmdbFetch<MovieCastMemberResponse>(url);
  return credits;
}

export async function getSimilarMovies(movie_id: string) {
  const url = `/movie/${movie_id}/similar?language=ru-RU&page=1`;
  const similars = await tmdbFetch<SimilarMoviesResponse>(url);
  return similars;
}

export async function getDiscoverMovies({
  page = '1',
  sort_by = 'popularity.desc'
}: {
  sort_by?: string;
  page?: string;
}) {
  const searchParams = new URLSearchParams({
    language: 'ru-RU',
    sort_by,
    page
  });

  const discovers = await tmdbFetch<MoviesResponse>(
    `/discover/movie?${searchParams.toString()}`
  );

  return discovers;
}
