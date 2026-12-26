export default function BodyMovieSkeleton() {
  return (
    <div className="flex flex-col w-full md:flex-row flex-1  h-1/3 gap-5 items-start ">
      <div className="flex-3 h-full w-full rounded-md mb-5">
        {/*loader overview*/}
        <div className="h-1/2 w-full mb-5">
          <div className="h-1/5 mb-2 w-1/3 rounded-sm bg-(--muted) animate-pulse" />
          <div className="h-4/5 w-4/5 rounded-lg bg-(--muted) animate-pulse" />
        </div>
        {/*loader film details*/}
        <div className="h-1/2 w-full grid grid-cols-2 grid-rows-2 gap-4 mb-5">
          <div className="w-full h-full rounded-lg bg-(--muted) animate-pulse" />
          <div className="w-full h-full rounded-lg bg-(--muted) animate-pulse" />
          <div className="w-full h-full rounded-lg bg-(--muted) animate-pulse" />
          <div className="w-full h-full rounded-lg bg-(--muted) animate-pulse" />
        </div>
      </div>
      <div className="flex-1 hidden md:grid grid-rows-[1fr_3fr_2fr] gap-5 w-full h-full  rounded-md p-2">
        <div className="h-full w-full rounded-md bg-(--muted) animate-pulse" />
        <div className="h-full w-full rounded-md bg-(--muted) animate-pulse" />
        <div className="h-full w-full rounded-md bg-(--muted) animate-pulse" />
      </div>
    </div>
  );
}
