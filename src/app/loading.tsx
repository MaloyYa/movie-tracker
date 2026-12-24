import { LoaderCircleIcon } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex-1  flex  items-center">
      <LoaderCircleIcon className="my-auto mx-auto animate-spin size-15 text-(--accent)" />
    </main>
  );
}
