import { Genre } from '@/app/types';

interface GenreTagsProps {
  genres: Genre[];
}

export default function GenreTags({ genres }: GenreTagsProps) {
  return (
    <ul className='flex gap-3'>
      {genres.length &&
        genres.map(genre => (
          <li
            key={genre.id}
            className='bg-[#292B31] opacity-75 text-(--foreground) px-4 py-1 font-semibold capitalize rounded-full'
          >
            {genre.name}
          </li>
        ))}
    </ul>
  );
}
