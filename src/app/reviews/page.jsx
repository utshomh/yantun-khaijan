import { ReviewCard } from "@/components/review/ReviewCard";
import { getReviews } from "@/lib/api";

export default async function Reviews() {
  const reviews = await getReviews();

  return (
    <div className="flex-1 px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}
