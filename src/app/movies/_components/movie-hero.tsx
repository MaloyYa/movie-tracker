import Image from 'next/image';

export default function MovieHero() {
  return (
    <div className='relative h-75 w-full flex items-center pl-3 mb-5'>
      <Image
        className='absolute -z-10 aspect-2/3 rounded-md h-auto'
        alt=''
        fill
        src='/movie-hero-bg.jpg'
        sizes='100vw'
      />
      <div className='z-10 flex flex-col gap-3  antialiased'>
        <h3 className='text-4xl font-black text-(--foreground) [word-spacing:5px]'>
          Все <span className='text-(--accent)'>фильмы</span>
        </h3>
        <p className='text-(--muted)'>
          <em>
            Открой для себя тысячи фильмов и найди <br /> свой следующий шедевр
          </em>
        </p>
      </div>
    </div>
  );
}
