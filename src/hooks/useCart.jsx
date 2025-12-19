import { use } from "react";
import { CartContext } from "@/context/CartProvider";

export default function useCart() {
  const cartContext = use(CartContext);

  if (!cartContext)
    throw new Error("useCart is only usable inside a CartContext");

  return cartContext;
}
