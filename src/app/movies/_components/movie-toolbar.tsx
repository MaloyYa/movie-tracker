'use client';

import clsx from 'clsx';

export const MovieToolbar = ({ isOpen }: { isOpen: boolean }) => {
  return (
    <form
      className={clsx([
        'w-full  bg-emerald-500 h-min rounded-md',
        isOpen ? 'block' : 'hidden'
      ])}
    >
      <div>
        <div></div>
      </div>
    </form>
  );
};
