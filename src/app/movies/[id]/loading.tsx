import BodyFilmSkeleton from './_components/skeletons/body-movie-skeleton';
import HeroFilmSkeleton from './_components/skeletons/hero-movie-skeleton';
export default function MovieLoadingPage() {
  return (
    <div className='self-start w-full h-screen px-[2%]'>
      <HeroFilmSkeleton />
      <BodyFilmSkeleton />
    </div>
  );
}
