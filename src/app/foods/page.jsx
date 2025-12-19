import { FoodCard } from "@/components/food/FoodCard";
import { getFoods } from "@/lib/api";

export default async function Foods() {
  const foods = await getFoods();

  return (
    <div className="flex-1 px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </div>
  );
}
