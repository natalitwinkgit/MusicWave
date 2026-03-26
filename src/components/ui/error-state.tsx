import Link from "next/link";

interface ErrorStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function ErrorState({
  title,
  description,
  actionLabel = "Повернутися на головну",
  actionHref = "/",
}: ErrorStateProps) {
  return (
    <div className="rounded-[2rem] border border-rose-400/20 bg-rose-400/10 p-8 text-center shadow-[0_24px_100px_-50px_rgba(244,63,94,0.55)]">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-200/80">
        Щось пішло не так
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold text-white">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-rose-50/80">
        {description}
      </p>
      <Link
        className="mt-6 inline-flex items-center justify-center rounded-full border border-rose-200/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
        href={actionHref}
      >
        {actionLabel}
      </Link>
    </div>
  );
}
