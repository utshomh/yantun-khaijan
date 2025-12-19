export function FoodCardSkeleton() {
  return (
    <div className="bg-base-200 rounded-2xl overflow-hidden border border-border animate-pulse">
      {/* Image skeleton */}
      <div className="h-48 w-full bg-base-300" />

      {/* Content skeleton */}
      <div className="p-4 space-y-4">
        <div className="space-y-2">
          <div className="h-5 w-3/4 bg-base-300 rounded" />
          <div className="h-4 w-1/3 bg-base-300 rounded" />
          <div className="h-5 w-20 bg-base-300 rounded" />
        </div>

        <div className="ml-auto w-fit flex items-center gap-2">
          <div className="h-9 w-20 bg-base-300 rounded-xl" />
          <div className="h-9 w-20 bg-base-300 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
