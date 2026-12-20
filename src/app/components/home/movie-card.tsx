import { PopularFilm } from '@/app/lib/tmdb/types';
import { Clapperboard, StarIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export const MovieCard = ({ id, poster_path, release_date, title, vote_average }: PopularFilm) => {
    const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
    const releaseYear = release_date ? new Date(release_date).getFullYear() : '';
    return (
        <Link
            href={`/movies/${id}`}
            className="flex flex-col gap-2.5 w-full bg-black p-2 rounded-lg">
            <h3 className="text-(--foreground) text-xl font-black text-center">{title}</h3>
            {poster_path ? (
                <Image
                    src={`${TMDB_IMAGE_BASE_URL}${poster_path}`}
                    alt={title}
                    width={300}
                    height={450}
                    className="rounded-lg object-cover w-full aspect-2/3 border-(--border-subtle)"
                />
            ) : (
                <div className="aspect-2/3 w-full rounded-lg bg-(--surface) flex items-center justify-center">
                    <Clapperboard className="size-12 text-(--muted)" />
                </div>
            )}
            <div className="flex justify-between items-center pr-2">
                <div className="flex gap-3 rating items-center pr-2">
                    <StarIcon className="size-6 fill-(--accent) stroke-(--accent)" />

                    <p className="text-(--foreground) text-lg">{vote_average.toFixed(1)}</p>
                </div>
                {releaseYear && <p className="text-md text-(--foreground) font-semibold">{releaseYear}</p>}
            </div>
        </Link>
    );
};
