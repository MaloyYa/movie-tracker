'use client';

import { Star } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import SortMenu from './sort-menu';

const SORT_OPTIONS = [
  {
    label: 'Сначала популярные',
    value: 'popularity.desc'
  },
  {
    label: 'Менее популярные',
    value: 'popularity.asc'
  }
];

export default function SortTools() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Читаем текущее значение напрямую из URL
  const currentSort = searchParams.get('sort_by') ?? 'popularity.desc';

  const changeSortBy = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort_by', value);

    // Обязательно ставим '?' перед параметрами
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className='mb-5'>
      <SortMenu
        Icon={<Star />}
        value={currentSort}
        changeSortFunction={changeSortBy}
        sortOptions={SORT_OPTIONS}
      />
    </div>
  );
}
