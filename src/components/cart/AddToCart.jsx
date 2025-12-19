"use client";

import { Bookmark } from "lucide-react";
import useCart from "@/hooks/useCart";

export default function AddToCart({ item }) {
  const { addToCart } = useCart();

  return (
    <button className="btn btn-sm" onClick={() => addToCart(item)}>
      Add to Cart <Bookmark className="w-5" />
    </button>
  );
}
