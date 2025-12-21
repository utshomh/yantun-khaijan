import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { getFood } from "@/lib/api";
import AddToCart from "@/components/cart/AddToCart";
import { redirect } from "next/navigation";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const { title } = await getFood(id);
  return {
    title,
  };
}

export default async function Food({ params }) {
  const { id } = await params;
  const food = await getFood(id);

  if (!food.title) redirect("/foods");

  return (
    <div className="flex-1 px-6 bg-base-100">
      <div className="max-w-5xl grid gap-8 md:grid-cols-2">
        {/* Image */}
        <div className="relative w-full h-80 rounded-2xl overflow-hidden border border-border">
          <Image
            src={food.foodImg}
            alt={food.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Details */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-primary">{food.title}</h1>

          <div className="flex flex-wrap gap-2 text-sm">
            <span className="px-3 py-1 rounded-full bg-base-200 text-secondary">
              {food.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-base-200 text-secondary">
              {food.area}
            </span>
          </div>

          <p className="text-2xl font-semibold text-primary">৳ {food.price}</p>

          <div className="flex gap-3 pt-4">
            <AddToCart item={food} />

            <Link href={food.video} target="_blank" className="btn btn-outline">
              Watch Recipe <Play className="w-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
