export default function SearchFilm() {
    return (
        <section className=" self-center w-4/5 min-h-25 border-2 rounded-xl border-(--accent) p-2.5 text-base flex flex-col gap-5">
            <p className="rounded-2xl bg-orange-600 text-orange-400 max-w-min px-2 font-semibold">Discover</p>
            <h2 className="text-white text-2xl font-semibold">Find your next favorite movie.</h2>
            <label
                htmlFor="search-film"
                className="min-w-max flex gap-5">
                Type name of film
                <input
                    type="search"
                    id="search-film"
                    className="min-w-max"
                />
            </label>
        </section>
    );
}
