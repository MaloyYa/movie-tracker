import { Navlinks } from '@/app/_components/layout/header/nav-links';

import Link from 'next/link';

export default function Header() {
  return (
    <>
      <header className='flex justify-between items-center px-5 pt-5'>
        <Link href='/' className='text-4xl font-bold leading-tight'>
          Movie<span className='text-(--accent)'>Tracker</span>
        </Link>
        <Navlinks />
      </header>
      <hr className='border border-b h-0.5 w-full border-(--border) my-4' />
    </>
  );
}
