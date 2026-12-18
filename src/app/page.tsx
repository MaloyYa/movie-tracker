'use client';

import SearchFilm from '@/app/ui/home/Search';

export default function Home() {
    return (
        <main className="bg-(--background) flex min-h-screen flex-col py-6 px-10">
            <SearchFilm />
        </main>
    );
}
