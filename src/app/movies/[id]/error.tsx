"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Здесь можно отправить ошибку в систему логирования (например, Sentry)
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-10">
      <h2 className="text-xl font-bold">
        Что-то пошло не так при загрузке фильма
      </h2>
      <p className="text-gray-500">{error.message}</p>
      <button
        onClick={() => reset()}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Попробовать снова
      </button>
    </div>
  );
}
