'use client';
import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const routes = [
    { name: 'Home', path: '/' },
    { name: 'Movies', path: '/movies' },
    { name: 'Watchlist', path: '/watchlist' },
];
export const Navlinks = () => {
    const pathname = usePathname();
    return (
        <nav className="flex gap-4.5 text-xl font-semibold">
            {routes.map((route) => (
                <Link
                    href={route.path}
                    key={route.name}
                    className={clsx([
                        'hover:scale-105 hover:text-(--accent-hover) transition-transform duration-300',
                        {
                            'text-(--accent)': pathname === route.path,
                        },
                    ])}>
                    {route.name}
                </Link>
            ))}
        </nav>
    );
};
