"use client";

import { Anek_Bangla } from "next/font/google";

import { Star } from "lucide-react";
import { Heart } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const anek = Anek_Bangla({ options: {} });

export function ReviewCard({ review }) {
  const [likes, setLikes] = useState(review.likes.length);

  return (
    <div
      className={`${anek.className} bg-base-200 border border-border rounded p-5 shadow-sm flex flex-col justify-between gap-4`}
    >
      <div className="space-y-2">
        {/* User info */}
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 rounded-full overflow-hidden border border-border">
            <Image
              src={review.photo}
              alt={review.user}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex-1">
            <p className="font-semibold text-primary leading-tight">
              {review.user}
            </p>
            <p className="text-xs text-primary">{review.email}</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 text-primary text-sm">
          {Array.from({ length: 5 }).map((_, i) =>
            i < review.rating ? (
              <Star key={i} className="w-6 h-6 fill-primary stroke-none" />
            ) : (
              <Star
                key={i}
                className="w-6 h-6 fill-[#f1e7dd] stroke-none opacity-70"
              />
            )
          )}
        </div>

        {/* Review text */}
        <p className="text-sm text-primary leading-relaxed">{review.review}</p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-sm pt-2">
        <button
          className="btn btn-sm btn-outline"
          onClick={() => setLikes((likes) => likes + 1)}
        >
          {likes} likes <Heart className="w-5" />
        </button>
      </div>
    </div>
  );
}
