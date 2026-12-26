import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { ReactNode } from 'react';
interface GridSectionProps<T> {
  title: string;
  renderArray: T[];
  hrefTitle: string;
  href: string;
  renderItem: (item: T) => ReactNode;
}
export default function GridSection<T>({
  title,
  href,
  renderItem: Children,
  renderArray,
  hrefTitle
}: GridSectionProps<T>) {
  return (
    <section className='flex flex-col gap-3 w-full px-5 mb-5 md:mb-10'>
      <div className='flex w-full justify-between'>
        <h4 className='pr-5 font-semibold text-2xl'>{title}</h4>

        <Link
          href={href}
          className='text-(--muted) flex gap-2 hover:text-(--foreground) transition-colors duration-300 items-center'
        >
          <span>{hrefTitle}</span>
          <ChevronRight />
        </Link>
      </div>
      <ul className='grid w-full grid-cols-[1fr_1fr] md:grid-cols-[1fr_1fr_1fr] lg:grid-cols-[1fr_1fr_1fr_1fr_1fr]  gap-5'>
        {renderArray?.map((item, index) => (
          <Children {...item} key={index} />
        ))}
      </ul>
    </section>
  );
}
