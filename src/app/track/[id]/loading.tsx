export default function TrackLoading() {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
      <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-6">
        <div className="aspect-square animate-pulse rounded-[2rem] bg-white/10" />
      </div>
      <div className="space-y-5">
        <div className="h-3 w-24 animate-pulse rounded-full bg-white/10" />
        <div className="h-12 w-full max-w-xl animate-pulse rounded-3xl bg-white/10" />
        <div className="h-5 w-full max-w-2xl animate-pulse rounded-full bg-white/10" />
        <div className="grid gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              className="h-24 animate-pulse rounded-[1.75rem] border border-white/10 bg-white/5"
              key={index}
            />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-[2rem] border border-white/10 bg-white/5" />
      </div>
    </div>
  );
}
