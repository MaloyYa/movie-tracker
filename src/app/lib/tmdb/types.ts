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
export type MovieCastMember = {
  adult: boolean;
  gender: number;
  id: number;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string;
  cast_id: string;
  character: string;
  credit_id: string;
  department: string;
  order: 0;
};
export type MovieCrewMember = {
  adult: boolean;
  credit_id: string;
  department: string;
  gender: number;
  id: number;
  job: string;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string;
};
export type MovieCastMemberResponse = {
  cast: MovieCastMember[];
  crew: MovieCrewMember[];
  id: number;
};

export type SimilarMoviesResponse = {
  page: number;
  results: Array<SimilarMovie>;
  total_pages: number;
  total_results: number;
};

export type SimilarMovie = {
  adult: boolean;
  backdrop_path: string;
  genre_ids: Array<number>;
  id: 7191;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  softcore: boolean;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};
