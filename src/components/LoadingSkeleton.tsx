import { Loader2 } from 'lucide-react';

export function LoadingSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Fetching weather intelligence"
      className="space-y-6"
    >
      <div className="flex items-center gap-3 rounded-xl border border-[#2b2b2b] bg-[#111111] px-4 py-3.5">
        <Loader2
          className="h-4 w-4 animate-spin text-[#3b82f6]"
          aria-hidden="true"
        />
        <span className="text-sm font-medium text-white">
          Fetching weather intelligence...
        </span>
      </div>

      {/* Current Weather + Metrics Skeleton Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-[#2b2b2b] bg-[#111111] p-6 lg:col-span-5">
          <div className="skeleton-shimmer h-5 w-36 rounded" />
          <div className="skeleton-shimmer mt-2 h-4 w-24 rounded" />
          <div className="mt-8 flex items-center justify-between">
            <div className="skeleton-shimmer h-16 w-36 rounded-lg" />
            <div className="skeleton-shimmer h-16 w-16 rounded-xl" />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#2b2b2b] pt-5">
            <div className="skeleton-shimmer h-10 rounded" />
            <div className="skeleton-shimmer h-10 rounded" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-xl border border-[#2b2b2b] bg-[#111111] p-5"
            >
              <div className="skeleton-shimmer h-4 w-24 rounded" />
              <div className="skeleton-shimmer mt-5 h-8 w-20 rounded" />
              <div className="skeleton-shimmer mt-2 h-3 w-28 rounded" />
            </div>
          ))}
        </div>
      </div>

      {/* Chart Skeleton */}
      <div className="rounded-xl border border-[#2b2b2b] bg-[#111111] p-6">
        <div className="flex items-center justify-between">
          <div className="skeleton-shimmer h-5 w-48 rounded" />
          <div className="skeleton-shimmer h-4 w-32 rounded" />
        </div>
        <div className="skeleton-shimmer mt-6 h-[240px] w-full rounded-lg" />
      </div>

      {/* 7-Day Forecast Skeleton */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {Array.from({ length: 7 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-[#2b2b2b] bg-[#111111] p-4"
          >
            <div className="skeleton-shimmer h-4 w-12 rounded" />
            <div className="skeleton-shimmer mt-1.5 h-3 w-16 rounded" />
            <div className="skeleton-shimmer my-5 h-8 w-8 rounded-lg" />
            <div className="skeleton-shimmer h-5 w-20 rounded" />
            <div className="skeleton-shimmer mt-2 h-3 w-full rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
