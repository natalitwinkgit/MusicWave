interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  level?: 1 | 2 | 3;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  level = 2,
}: SectionHeadingProps) {
  const HeadingTag = level === 1 ? "h1" : level === 3 ? "h3" : "h2";
  const titleClassName =
    level === 1
      ? "font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl"
      : level === 3
        ? "font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
        : "font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl";

  return (
    <div className="max-w-2xl space-y-3">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-300/80">
          {eyebrow}
        </p>
      ) : null}
      <HeadingTag className={titleClassName}>{title}</HeadingTag>
      {description ? (
        <p className="text-sm leading-7 text-slate-300 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
