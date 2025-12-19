export function ReviewCardSkeleton() {
  return (
    <div className="bg-base-200 border border-border rounded-2xl p-5 space-y-4 animate-pulse">
      {/* User info skeleton */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-base-300" />

        <div className="flex-1 space-y-2">
          <div className="h-4 w-32 bg-base-300 rounded" />
          <div className="h-3 w-20 bg-base-300 rounded" />
        </div>
      </div>

      {/* Rating skeleton */}
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-4 w-4 bg-base-300 rounded-sm" />
        ))}
      </div>

      {/* Review text skeleton */}
      <div className="space-y-2">
        <div className="h-4 w-full bg-base-300 rounded" />
        <div className="h-4 w-full bg-base-300 rounded" />
        <div className="h-4 w-4/5 bg-base-300 rounded" />
      </div>

      {/* Footer skeleton */}
      <div className="flex justify-between pt-2">
        <div className="h-3 w-16 bg-base-300 rounded" />
        <div className="h-3 w-24 bg-base-300 rounded" />
      </div>
    </div>
  );
}
