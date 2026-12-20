import { Clapperboard, StarIcon } from 'lucide-react';

export const MovieCardSkeleton = () => {
    return (
        <article className="flex flex-col gap-2.5">
            <div className="h-full w-full rounded-md flex justify-center items-center bg-(--surface)  animate-smooth-skeleton hover:bg-(--surface-hover) border-(--border-subtle)">
                <Clapperboard className="size-6 opacity-50" />
            </div>
            <div className="flex gap-3 rating items-center pr-2">
                <StarIcon className="size-6 fill-(--accent) stroke-(--accent)" />
                <div className="h-6 w-full  animate-smooth-skeleton bg-(--surface) rounded-md" />
            </div>
        </article>
    );
};
