import Image from "next/image";
import Link from "next/link";

export function FoodCard({ food }) {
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
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold text-primary line-clamp-1">
          {food.title}
        </h3>

        <p className="text-sm text-secondary">{food.category}</p>

        <div className="flex items-center justify-between pt-2">
          <span className="font-bold text-primary">৳ {food.price}</span>

          <Link href={`/foods/${food.id}`} className="btn px-4 py-2 text-sm">
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
