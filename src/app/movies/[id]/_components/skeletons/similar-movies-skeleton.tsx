import { Clapperboard } from 'lucide-react';

export default function SimilarMoviesSkeleton() {
  return (
    <section className='flex flex-col gap-3 w-full px-5 mb-5 md:mb-10'>
      <h4 className='pr-5 font-semibold text-2xl'>Похожие фильмы</h4>
      <ul className='grid w-full grid-cols-[1fr_1fr_1fr] md:grid-cols-[1fr_1fr_1fr_1fr] lg:grid-cols-[1fr_1fr_1fr_1fr_1fr]  gap-5'>
        {new Array(5).fill(0).map((_, index) => (
          <div
            key={index}
            className='w-full h-40 md:h-60 bg-(--muted) animate-pulse rounded-md flex justify-center items-center'
          >
            <Clapperboard className='size-20 stroke-(--foreground)' />
          </div>
        ))}
      </ul>
    </section>
  );
}
