export default function Loading() {
  return (
    <div className='flex-1 grid grid-rows-[2.8fr_4fr] h-screen gap-5 px-5 '>
      <div className='bg-(--muted)  animate-pulse rounded-md' />
      <div className='bg-(--muted)  animate-pulse rounded-md' />
    </div>
  );
}
