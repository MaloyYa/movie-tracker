'use client';

import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function BackButton() {
  const { back } = useRouter();
  return (
    <button
      onClick={back}
      className='p-2  block rounded-md text-(--foreground-secondary) bg-transparent hover:text-(--foreground) transition-transform duration-300 mb-5 md:mb-10 cursor-pointer hover:scale-105'
    >
      <div className='flex gap-2'>
        <ArrowLeft />
        <p className='font-bold'>Вернуться назад</p>
      </div>
    </button>
  );
}
