export type PopularFilm = {
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    release_date: string;
    vote_average: number;
};
export type PopularMoviesResponse = {
    page: number;
    results: PopularFilm[];
    total_pages: number;
    total_results: number;
};
