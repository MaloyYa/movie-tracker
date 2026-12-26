import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

import Footer from "./components/layout/footer";
import { Header } from "./components/layout";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["cyrillic", "latin"],
});
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Movie Tracker",
  description: "Discover movies and build your personal watchlist.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${interSans.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-dvh  flex flex-col  overflow-x-hidden">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
