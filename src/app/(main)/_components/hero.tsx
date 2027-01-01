import { SearchBar } from '@/app/_components/shared';

export default function Hero() {
  return (
    <section className='self-center w-full min-h-25 border-2 rounded-xl  bg-(--surface) border-(--border) p-2.5 text-base flex flex-col gap-5'>
      <p className=' uppercase text-orange-400 max-w-min px-2 font-semibold'>
        Discover
      </p>
      <h2 className=' text-2xl font-semibold text-(--foreground)'>
        Find your next favorite movie.
      </h2>
      <p className='text-(--muted)'>
        {' '}
        Explore movies, discover new stories and build your personal collection.
      </p>

      <SearchBar />
    </section>
  );
}
