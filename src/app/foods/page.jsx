import { getFoods } from "@/lib/api";
import Search from "@/components/Search";
import FoodCard from "@/components/food/FoodCard";

export const metadata = {
  title: "All Foods",
  description: "Best Foods in Tap of a Button",
};

export default async function Foods({ searchParams }) {
  const { search = "" } = await searchParams;
  const foods = await getFoods(search);

  return (
    <div className="flex-1 px-6 space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <h2 className="text-5xl font-bold">
          All Available Foods ({foods.length})
        </h2>
        <Search />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </div>
  );
}
