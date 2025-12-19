export default function FoodSkeleton() {
  return (
    <div className="flex-1 px-6 bg-base-100 animate-pulse">
      <div className="max-w-5xl grid gap-8 md:grid-cols-2">
        {/* Image skeleton */}
        <div className="w-full h-80 rounded-2xl bg-base-300 border border-border" />

        {/* Details skeleton */}
        <div className="space-y-4">
          <div className="h-8 w-3/4 bg-base-300 rounded" />

          <div className="flex gap-2">
            <div className="h-6 w-20 bg-base-300 rounded-full" />
            <div className="h-6 w-24 bg-base-300 rounded-full" />
          </div>

          <div className="h-7 w-32 bg-base-300 rounded" />

          <div className="flex gap-3 pt-4">
            <div className="h-11 w-32 bg-base-300 rounded-xl" />
            <div className="h-11 w-36 bg-base-300 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
