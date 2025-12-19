"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Bookmark } from "lucide-react";
import useCart from "@/hooks/useCart";

export function FoodCard({ food }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-base-200 rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition">
      {/* Image */}
      <div className="relative h-48 w-full">
        <Image
          src={food.foodImg}
          alt={food.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-primary line-clamp-1">
            {food.title}
          </h3>

          <p className="text-sm text-secondary">{food.category}</p>
          <span className="font-bold text-primary">৳ {food.price}</span>
        </div>

        <div className="ml-auto w-fit flex items-center gap-2">
          <button className="btn btn-sm" onClick={() => addToCart(food)}>
            Add to Cart <Bookmark className="w-5" />
          </button>
          <Link href={`/foods/${food.id}`} className="btn btn-sm">
            View <Eye className="w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
