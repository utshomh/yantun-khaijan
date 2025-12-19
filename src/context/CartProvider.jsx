"use client";

import { createContext, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (item) =>
    setCart((cart) =>
      cart.find((existingItem) => item.id === existingItem.id)
        ? cart
        : [...cart, item]
    );

  const removeFromCart = (id) =>
    setCart((cart) => cart.filter((item) => item.id !== id));

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}
