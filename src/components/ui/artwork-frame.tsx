/* eslint-disable @next/next/no-img-element */

interface ArtworkFrameProps {
  src: string | null;
  alt: string;
  className?: string;
  rounded?: "lg" | "xl" | "2xl";
}

export function ArtworkFrame({
  src,
  alt,
  className = "",
  rounded = "2xl",
}: ArtworkFrameProps) {
  const initials = alt
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
    .slice(0, 2);

  return (
    <div
      className={`relative overflow-hidden border border-white/10 bg-slate-950 shadow-[0_24px_80px_-36px_rgba(56,189,248,0.55)] ${
        rounded === "lg"
          ? "rounded-2xl"
          : rounded === "xl"
            ? "rounded-[1.75rem]"
            : "rounded-[2rem]"
      } ${className}`}
    >
      {src ? (
        <img
          alt={alt}
          className="h-full w-full object-cover"
          loading="lazy"
          src={src}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.24),_transparent_42%),linear-gradient(140deg,_rgba(15,23,42,1),_rgba(17,24,39,0.82)_55%,_rgba(10,10,18,1))] text-3xl font-semibold tracking-[0.2em] text-white/70">
          {initials || "MW"}
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,_rgba(15,23,42,0)_50%,_rgba(15,23,42,0.16)_100%)]" />
    </div>
  );
}
