interface MovieTitleProps {
  title: string;
  original_title: string;
}

export default function MovieTitle({ title, original_title }: MovieTitleProps) {
  return (
    <div className="pt-10 flex flex-col mb-4 md:mb-6 lg:mb-8">
      <h2 className=" font-black text-(var(--foreground)) text-lg md:text-2xl lg:text-4xl">
        {title}
      </h2>
      <h3 className="text-(--muted) text-base md:text-lg lg:text-xl">
        {original_title}
      </h3>
    </div>
  );
}
