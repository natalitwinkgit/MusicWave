import { LoadingCards } from "@/components/ui/loading-cards";

export default function RootLoading() {
  return (
    <div className="space-y-8">
      <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
        <div className="h-3 w-32 animate-pulse rounded-full bg-white/10" />
        <div className="mt-5 h-10 w-full max-w-2xl animate-pulse rounded-2xl bg-white/10" />
        <div className="mt-4 h-5 w-full max-w-xl animate-pulse rounded-full bg-white/10" />
        <div className="mt-3 h-5 w-full max-w-lg animate-pulse rounded-full bg-white/10" />
      </div>
      <LoadingCards count={6} />
    </div>
  );
}
