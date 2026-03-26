import Link from "next/link";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center shadow-[0_30px_120px_-50px_rgba(96,165,250,0.45)]">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-sky-400/20 bg-sky-400/10 text-sky-200">
        <WaveIcon />
      </div>
      <h3 className="font-display text-2xl font-semibold text-white">{title}</h3>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-300">
        {description}
      </p>
      {actionLabel && actionHref ? (
        <Link
          className="mt-6 inline-flex items-center justify-center rounded-full border border-sky-400/30 bg-sky-400/10 px-5 py-2.5 text-sm font-medium text-sky-100 transition hover:border-sky-300/50 hover:bg-sky-400/15"
          href={actionHref}
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}

function WaveIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M3 12c1.3 0 1.7-3 3-3s1.7 6 3 6 1.7-9 3-9 1.7 12 3 12 1.7-6 3-6 1.7 3 3 3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}
