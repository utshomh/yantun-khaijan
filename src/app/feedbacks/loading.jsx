import { FeedbackCardSkeleton } from "@/components/feedback/FeedbackCardSkeleton";

export default function FeedbackLoading() {
  return (
    <div className="flex-1 px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...new Array(6)].map((_, index) => (
          <FeedbackCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}
