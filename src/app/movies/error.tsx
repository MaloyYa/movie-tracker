'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { replace } = useRouter();
  return (
    <main className='p-6 text-center flex-1 flex flex-col justify-center items-center'>
      <h2 className='text-xl font-bold text-red-600'>Что-то пошло не так!</h2>
      <p className='my-2 text-gray-600'>{error.message}</p>
      <button
        onClick={() => {
          replace('/movies?page=1');
          reset();
        }}
        className='mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 cursor-pointer'
      >
        Вернуться в каталог
      </button>
    </main>
  );
}
