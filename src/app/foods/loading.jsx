import { FoodCardSkeleton } from "@/components/food/FoodCardSkeleton";

export default function FoodsLoading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...new Array(6)].map((_, index) => (
        <FoodCardSkeleton key={index} />
      ))}
    </div>
  );
}
