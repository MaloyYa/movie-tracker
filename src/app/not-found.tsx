import Link from 'next/link';

const NotFoundPage = () => {
  return (
    <main className='flex-1 flex flex-col justify-center items-center gap-5'>
      <h1 className='text-lg md:text-2xl font-black'>Страница не найдена</h1>
      <Link
        href='/'
        className='p-2 rounded-md text-base md:text-xl bg-(--accent) hover:bg-(--accent-hover) font-bold transition-transform duration-500'
      >
        Вернуться на главную
      </Link>
    </main>
  );
};

export { NotFoundPage as default };
