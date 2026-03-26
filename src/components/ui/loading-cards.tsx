interface LoadingCardsProps {
  count?: number;
}

export function LoadingCards({ count = 6 }: LoadingCardsProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5"
          key={index}
        >
          <div className="aspect-square animate-pulse bg-white/10" />
          <div className="space-y-3 p-5">
            <div className="h-4 w-3/4 animate-pulse rounded-full bg-white/10" />
            <div className="h-3 w-1/2 animate-pulse rounded-full bg-white/10" />
            <div className="h-3 w-full animate-pulse rounded-full bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}
