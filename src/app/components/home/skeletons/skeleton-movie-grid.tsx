import Link from 'next/link';
import { MovieCardSkeleton } from './skeleton-movie-card';
import { MoveRight } from 'lucide-react';

export const SkeletonMovieGrid = () => {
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
            <ul className="grid grid-cols-2 gap-4 md:gap-8 md:grid-cols-3 bg-(--background) min-h-200">
                {new Array(6).fill(0).map((_, index) => (
                    <MovieCardSkeleton key={index} />
                ))}
            </ul>
        </section>
    );
};
