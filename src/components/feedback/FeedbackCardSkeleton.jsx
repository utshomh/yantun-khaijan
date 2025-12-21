"use client";

export function FeedbackCardSkeleton() {
  return (
    <div className="p-4 rounded border border-border bg-base-100 animate-pulse">
      <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
      <div className="h-3 bg-muted rounded w-1/2"></div>
    </div>
  );
}
