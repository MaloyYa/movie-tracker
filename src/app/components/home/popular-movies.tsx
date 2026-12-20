import { MoveRight } from 'lucide-react';
import Link from 'next/link';

import { getPopular } from '@/app/lib/tmdb/endpoints';
import { MovieCard } from './movie-card';

export default async function PopularMovies() {
    const movies = await getPopular();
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
            <ul className="grid grid-cols-2 gap-3.5 place-items-center md:grid-cols-3 bg-(--background) min-h-40">
                {movies &&
                    movies.slice(0, 6).map((movie) => (
                        <MovieCard
                            key={movie.id}
                            {...movie}
                        />
                    ))}
            </ul>
        </section>
    );
}
