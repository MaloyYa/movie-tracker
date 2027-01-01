import { ChangeEvent, type ReactNode } from 'react';

interface SortMenuProps {
  Icon: ReactNode;
  value: string;
  sortOptions: Array<{
    label: string;
    value: string;
  }>;
  changeSortFunction: (option: string) => void;
}

export default function SortMenu({
  changeSortFunction,
  Icon,
  value,
  sortOptions
}: SortMenuProps) {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    changeSortFunction(e.target.value);
  };

  return (
    <label
      htmlFor='sort-select'
      className='flex gap-3 items-center text-lg text-(--accent) focus-within:text-(--surface) focus-within:bg-(--accent) focus-within:ring-red-200 ring-2 focus-within:ring-0 transition-all cursor-pointer duration-300 p-2 rounded-md max-w-min'
    >
      {Icon}
      <select
        id='sort-select'
        value={value}
        onChange={handleChange}
        className='px-2 py-1 bg-transparent focus:outline-none cursor-pointer font-semibold'
      >
        {sortOptions.map(option => (
          <option
            key={option.value}
            value={option.value}
            className='text-(--accent)'
          >
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
