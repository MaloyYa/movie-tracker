import Image from 'next/image';
import { TMDB_IMAGE_BASE_URL } from '../../shared/constants';
import FilmTitle from './film-title';
import FilmBio from './film-bio';
import GenreTags from './genre-tags';
import { Genre } from '@/app/types';

interface FilmHeroProps {
  poster_path: string;
  title: string;
  original_title: string;
  release_date: string;
  vote_average: number;
  runtime: number;
  genres: Genre[];
}
export default async function FilmHero(props: FilmHeroProps) {
  const {
    genres,
    original_title,
    poster_path,
    release_date,
    title,
    vote_average,
    runtime
  } = props;
  return (
    <section className=' flex gap-8 w-full mx-4 md:mx-[2.5%] lg:mx-[5%]'>
      <Image
        src={`${TMDB_IMAGE_BASE_URL}${poster_path}`}
        alt={title}
        width='260'
        height='400'
        className='rounded-2xl'
      />
      <div className='flex flex-col'>
        <FilmTitle title={title} original_title={original_title} />
        <FilmBio
          release_date={release_date}
          vote_average={vote_average}
          runtime={runtime}
        />
        <GenreTags genres={genres} />
        <form action=''></form>
      </div>
    </section>
  );
}
