'use client';

import clsx from 'clsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';

export default function Pagination({
  currentPage,
  totalPages
}: {
  currentPage: number;
  totalPages: number;
}) {
  const pathName = usePathname();
  const seacrhParams = useSearchParams();
  const router = useRouter();

  const goRoute = (numPage: number) => {
    const pn = pathName.toString();
    const sp = new URLSearchParams(seacrhParams);

    sp.set('page', numPage.toString());
    const route = `${pn}?${sp}`;
    console.log(sp);
    router.push(route);
  };
  const createLinks = () => {
    const arrLinks: (number | string)[] = [];

    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const startPage = Math.max(2, currentPage - 1);
    const endPage = Math.min(totalPages - 2, currentPage + 1);

    arrLinks.push(1);

    if (startPage > 2) {
      arrLinks.push('...');
    }

    for (let s = startPage; s <= endPage; s++) {
      arrLinks.push(s);
    }

    if (endPage < totalPages - 1) {
      arrLinks.push('...');
    }

    arrLinks.push(totalPages);

    return arrLinks;
  };

  const goPrev = () => goRoute(currentPage - 1);
  const goNext = () => goRoute(currentPage + 1);
  return (
    <div className='flex  items-center gap-3 self-center'>
      {currentPage !== 1 && (
        <button
          onClick={goPrev}
          className='p-2   text-(--foreground) font-semibold text-lg cursor-pointer border-2 border-(--foreground) rounded-md'
        >
          <ChevronLeft />
        </button>
      )}
      {createLinks().map(i => (
        <button
          key={i}
          className={clsx(
            'py-2 px-4 rounded-md border-2 shadow-sm',
            i === currentPage
              ? 'bg-(--accent) text-(--surface)'
              : 'text-(--foreground)  border-(--foreground) ',
            i !== '...' && 'cursor-pointer'
          )}
          onClick={() => {
            if (i !== '...') {
              goRoute(+i);
            } else return null;
          }}
        >
          {i}
        </button>
      ))}
      {currentPage !== totalPages && (
        <button
          onClick={goNext}
          className='p-2   text-(--foreground) font-semibold text-lg cursor-pointer border-2 border-(--foreground) rounded-md'
        >
          <ChevronRight />
        </button>
      )}
    </div>
  );
}
