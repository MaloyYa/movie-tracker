import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

import Footer from './components/layout/footer';
import { Header } from './components/layout';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Movie Tracker',
    description: 'Discover movies and build your personal watchlist.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html
            lang="ru"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
            <body className="min-h-dvh  flex flex-col p-4 md:p-10">
                <Header />
                {children}
                <Footer />
            </body>
        </html>
    );
}
