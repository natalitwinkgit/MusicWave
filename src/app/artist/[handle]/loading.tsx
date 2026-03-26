export default function ArtistLoading() {
  return (
    <div className="space-y-8">
      <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end">
          <div className="h-32 w-32 animate-pulse rounded-[2rem] bg-white/10" />
          <div className="flex-1 space-y-4">
            <div className="h-3 w-24 animate-pulse rounded-full bg-white/10" />
            <div className="h-12 w-full max-w-md animate-pulse rounded-3xl bg-white/10" />
            <div className="h-5 w-full max-w-2xl animate-pulse rounded-full bg-white/10" />
            <div className="h-5 w-full max-w-xl animate-pulse rounded-full bg-white/10" />
          </div>
        </div>
      </div>
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            className="h-24 animate-pulse rounded-[1.75rem] border border-white/10 bg-white/5"
            key={index}
          />
        ))}
      </div>
    </div>
  );
}
