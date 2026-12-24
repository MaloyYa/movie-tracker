import { Loader } from "@/app/components/shared";
export default function MovieLoadingPage() {
  return (
    <div className="flex flex-col  items-center self-center gap-5">
      <Loader />
      <h2 className="text-lg md:text-2xl text-(var(--foreground)">
        Загружаем данные о фильме ...
      </h2>
    </div>
  );
}
