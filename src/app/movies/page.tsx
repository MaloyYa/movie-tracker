import { MovieHero } from "../components/movies";

export default function MoviePage() {
  return (
    <main className="w-full flex-1">
      <MovieHero />

      <section>
        <h1>Movies</h1>
      </section>
    </main>
  );
}
