import AddFeedback from "@/components/feedback/AddFeedback";
import { FeedbackCard } from "@/components/feedback/FeedbackCard";
import { getFeedbacks } from "@/lib/api";

export const metadata = {
  title: "All Feedbacks",
  description: "Best Foods in Tap of a Button",
};

export default async function Feedbacks() {
  const feedbacks = await getFeedbacks();

  return (
    <div className="flex-1 px-6 space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <h2 className="text-5xl font-bold">
          All Available Feedbacks ({feedbacks.length})
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {feedbacks.map((feedback) => (
          <FeedbackCard key={feedback._id} feedback={feedback} />
        ))}
      </div>

      <AddFeedback />
    </div>
  );
}
