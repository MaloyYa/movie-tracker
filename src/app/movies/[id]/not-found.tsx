import { FaceSlightlyFrowning } from 'lucide-react';
import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div className=' flex flex-col flex-1 items-center justify-center gap-5'>
      <div className='flex gap-5 items-center self-center'>
        <FaceSlightlyFrowning className='h-6 w-6 md:h-8 md:w-8' />
        <h2 className='text-base md:text-2xl text-(--foreground) font-black'>
          Фильм не найден
        </h2>
      </div>
      <Link
        href='/movies'
        className='hover:scale-110 bg-(--accent) text-(--foreground) font-semibold  text-lg p-2 rounded-md transition-transform hover:bg-(--accent-hover) text-center'
      >
        Вернуться к каталогу
      </Link>
    </div>
  );
}
