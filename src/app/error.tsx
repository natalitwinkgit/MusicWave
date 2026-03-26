"use client";

import { ErrorState } from "@/components/ui/error-state";

export default function GlobalError({
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  return (
    <div className="space-y-6">
      <ErrorState
        description="Спробуйте перезавантажити маршрут або повернутися до головної сторінки."
        title="Сталася помилка під час рендерингу сторінки"
      />
      <button
        className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
        onClick={reset}
        type="button"
      >
        Спробувати знову
      </button>
    </div>
  );
}
