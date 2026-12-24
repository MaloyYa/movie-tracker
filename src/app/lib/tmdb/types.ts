export type Film = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
};
export type MoviesResponse = {
  page: number;
  results: Film[];
  total_pages: number;
  total_results: number;
};
