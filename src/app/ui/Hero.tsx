import { Navlinks } from '@/app/ui/nav-links';

import Link from 'next/link';

export default function Header() {
    return (
        <header className="flex justify-between items-center">
            <Link
                href="/"
                className="text-4xl font-bold leading-tight">
                Movie<span className="text-(--accent)">Tracker</span>
            </Link>
            <Navlinks />
        </header>
    );
}
