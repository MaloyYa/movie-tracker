import { Genre } from "./genre.type";

export type FilmDetail = {
  adult: false;
  backdrop_path: string;
  belongs_to_collection: BelongToCollection;
  budget: number;
  genres: Genre[];
  homepage: string;
  id: null;
  imdb_id: string;
  origin_country: Array<string>;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
  release_date: "2026-12-16";
  revenue: 1171440792;
  runtime: 150;
  softcore: false;
  spoken_languages: SpokenLanguage[];
  status: string;
  tagline: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};
type SpokenLanguage = {
  english_name: string;
  iso_639_1: string;
  name: string;
};
type ProductionCountry = {
  iso_3166_1: string;
  name: string;
};
type ProductionCompany = {
  id: number;
  logo_path: string;
  name: string;
  origin_country: string;
};

type BelongToCollection = {
  id: number;
  name: string;
  poster_path: string;
  backdrop_path: string;
};
