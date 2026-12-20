import { SearchIcon } from 'lucide-react';

export default function Hero() {
    return (
        <section className="self-center w-full min-h-25 border-2 rounded-xl  bg-(--surface) border-(--border) p-2.5 text-base flex flex-col gap-5">
            <p className=" uppercase text-orange-400 max-w-min px-2 font-semibold">Discover</p>
            <h2 className=" text-2xl font-semibold text-(--foreground)">Find your next favorite movie.</h2>
            <p className="text-(--muted)"> Explore movies, discover new stories and build your personal collection.</p>

            <label
                htmlFor="search-film"
                className="flex gap-5 items-center border-(--border) rounded-md min-w-max hover:bg-(--surface-hover) transition-colors border  duration-300 p-2">
                <SearchIcon className="text-(--muted)" />
                <input
                    type="search"
                    id="search-film"
                    placeholder="Search movies..."
                    className="w-full focus:outline-0 text-(--foreground) text-lg [&::-webkit-search-cancel-button]:cursor-pointer
    [&::-webkit-search-cancel-button]:brightness-0
    [&::-webkit-search-cancel-button]:invert
    [&::-webkit-search-cancel-button]:opacity-60
    hover:[&::-webkit-search-cancel-button]:opacity-100"
                />
            </label>
        </section>
    );
}
