import Link from 'next/link';

import { MoveRight } from 'lucide-react';

import { PopularFilm } from '@/app/lib/tmdb/types';
import { MovieCard } from './movie-card';

export const MovieGrid = ({ movies }: { movies: PopularFilm[] }) => {
    return (
        <section className="flex flex-col gap-2.5 w-full">
            <div className="flex justify-between">
                <h3 className="text-xl text-(--foreground) font-semibold">Popular movies</h3>
                <Link
                    href="/movies"
                    className="text-(--accent) flex gap-2">
                    <em>View all</em>
                    <MoveRight className="max-w-4" />
                </Link>
            </div>
            <ul className="grid grid-cols-2 gap-3.5 md:grid-cols-3 bg-(--background) min-h-40">
                {movies &&
                    movies.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            {...movie}
                        />
                    ))}
            </ul>
        </section>
    );
};
