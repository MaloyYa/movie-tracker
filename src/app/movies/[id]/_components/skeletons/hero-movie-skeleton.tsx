export default function HeroMovieSkeleton() {
  return (
    <div className="w-full h-[40vh] bg-(--surface) animate-pulse rounded-lg mb-5 md:mb-10 flex items-center gap-5">
      <div className="h-3/4 flex gap-5 ml-[5%] w-full items-center">
        <div className="h-full hidden md:flex w-40 md:w-50 rounded-md bg-(--muted)   animate-pulse items-center" />
        <div className="self-end w-full rounded-2xl flex flex-col gap-4 p-2">
          <div className="w-full md:w-4/7 flex flex-col gap-2">
            {/*loader title*/}
            <div className="w-full h-8 rounded-lg bg-(--muted)" />
            {/*loader subtitle*/}
            <div className="w-2/7 h-6 rounded-sm bg-(--muted)" />
          </div>
          {/*loader bio*/}
          <div className="flex gap-5 w-4/7">
            <div className="w-1/3 h-7 rounded-md bg-(--muted)" />
            <div className="w-1/3 h-7 rounded-md bg-(--muted)" />
            <div className="w-1/3 h-7 rounded-md bg-(--muted)" />
          </div>
          {/*loader genre tags*/}
          <div className="flex gap-4 w-2/5">
            <div className="w-1/4 h-6 bg-(--muted) rounded-md" />
            <div className="w-1/4 h-6 bg-(--muted) rounded-md" />
            <div className="w-1/4 h-6 bg-(--muted) rounded-md" />
          </div>
          {/*loader form*/}
          <div className="h-10 w-2/10 rounded-lg bg-(--muted)"></div>
        </div>
      </div>
    </div>
  );
}
