'use client';

import clsx from 'clsx';
import { Menu, X } from 'lucide-react'; // Добавили иконку крестика для закрытия
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const routes = [
    { name: 'Home', path: '/' },
    { name: 'Watchlist', path: '/watchlist' },
];

export const Navlinks = () => {
    const pathname = usePathname();
    const [isOpen, setOpen] = useState<boolean>(false);

    const menuToggle = () => {
        setOpen((prev) => !prev);
    };

    return (
        <nav className="relative gap-4.5 text-xl font-semibold md:flex">
            <button
                type="button"
                onClick={menuToggle}
                className="relative z-50 p-2 md:hidden">
                <Menu className="text-(--foreground) size-8 pointer-events-none" />
            </button>

            <ul
                className={clsx(
                    'md:flex md:static md:h-auto md:w-auto md:flex-row md:bg-transparent md:p-0 gap-5',
                    isOpen
                        ? 'fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-(--background)'
                        : 'hidden',
                )}>
                {routes.map((route) => (
                    <li key={route.name}>
                        <Link
                            href={route.path}
                            onClick={() => setOpen(false)}
                            className={clsx(
                                'hover:scale-105 hover:text-(--accent-hover) transition-transform duration-300 block',
                                pathname === route.path ? 'text-(--accent)' : 'text-(--muted)',
                            )}>
                            {route.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};
