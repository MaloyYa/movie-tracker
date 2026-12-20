import Hero from '@/app/components/home/hero';

import PopularMovies from '../components/home/popular-movies';
import { Suspense } from 'react';
import { SkeletonMovieGrid } from '../components/home/skeletons';

export default function Home() {
    return (
        <main className="bg-(--background) flex  flex-1 flex-col py-6 gap-5.5 w-full">
            <Hero />
            <Suspense fallback={<SkeletonMovieGrid />}>
                <PopularMovies />
            </Suspense>
        </main>
    );
}
