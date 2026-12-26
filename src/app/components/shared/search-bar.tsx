"use client";

import { SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDebounce } from "use-debounce";

type SearchBarProps = {
  className?: string;
};
export const SearchBar = ({ className }: SearchBarProps) => {
  const [query, setQuery] = useState<string>("");
  const router = useRouter();

  const [debouncedQuery] = useDebounce(query, 1000);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmed = debouncedQuery.trim();
    if (!trimmed) return;

    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };
  return (
    <form onSubmit={handleSearch} className={className}>
      <label
        htmlFor="search-film"
        className="flex gap-5 items-center border-(--border) rounded-md min-w-max hover:bg-(--surface-hover) transition-colors border  duration-300 p-2"
      >
        <SearchIcon className="text-(--muted)" />
        <input
          type="search"
          id="search-film"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full focus:outline-0 text-(--foreground) text-lg [&::-webkit-search-cancel-button]:cursor-pointer
    [&::-webkit-search-cancel-button]:brightness-0
    [&::-webkit-search-cancel-button]:invert
    [&::-webkit-search-cancel-button]:opacity-60
    hover:[&::-webkit-search-cancel-button]:opacity-100"
        />
      </label>
    </form>
  );
};
