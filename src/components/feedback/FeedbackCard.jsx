"use client";

export function FeedbackCard({ feedback }) {
  return (
    <div className="p-4 rounded border border-border bg-base-100 shadow-sm hover:shadow-md transition-shadow duration-200">
      <p className="text-text-primary">{feedback.message}</p>
      <p className="text-sm text-text-secondary mt-2">
        {new Date(feedback.createdAt).toLocaleString()}
      </p>
    </div>
  );
}
