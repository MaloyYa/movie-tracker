import BodyFilmSkeleton from './_components/skeletons/body-film-skeleton';
import HeroFilmSkeleton from './_components/skeletons/hero-film-skeleton';
export default function MovieLoadingPage() {
  return (
    <div className='self-start w-full h-screen px-[2%]'>
      <HeroFilmSkeleton />
      <BodyFilmSkeleton />
    </div>
  );
}
