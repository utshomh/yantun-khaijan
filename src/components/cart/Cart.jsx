"use client";

import Link from "next/link";
import { useState } from "react";
import CartItem from "./CartItem";
import { X, ShoppingCart, ShoppingBasket } from "lucide-react";

const mockCartItems = [
  {
    id: 53077,
    title: "Cabbage Soup",
    foodImg:
      "https://www.themealdb.com/images/media/meals/60oc3k1699009846.jpg",
    price: 654,
    category: "Vegetarian",
  },
];

export default function Cart() {
  const [open, setOpen] = useState(false);
  const cartIsEmpty = mockCartItems.length === 0;

  return (
    <div className="relative">
      {/* Cart Button */}
      <button onClick={() => setOpen(!open)} className="btn btn-sm btn-outline">
        <ShoppingCart className="w-5" />
        <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-white text-xs flex items-center justify-center">
          {mockCartItems.length}
        </span>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-base-100 border border-border rounded shadow-lg z-50">
          <div className="p-4 border-b border-primary flex items-center justify-between">
            <p className="font-semibold text-primary">Your Cart</p>
            <button className="btn btn-xs" onClick={() => setOpen(!open)}>
              <X className="w-5" />
            </button>
          </div>

          {/* Items */}
          <div className="max-h-64 overflow-y-auto">
            {cartIsEmpty ? (
              <div className="p-6 text-center space-y-4">
                <ShoppingBasket size={48} className="mx-auto" />

                <p className="font-medium text-lg text-primary">
                  Your cart is empty
                </p>

                <p className="text-sm text-secondary leading-relaxed">
                  Looks like you haven’t added anything yet. <br /> Let’s fix
                  that with something delicious.
                </p>
              </div>
            ) : (
              <>
                {mockCartItems.map((item) => (
                  <CartItem key={item.id} item={item} onDelete={() => {}} />
                ))}
              </>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-primary">
            {cartIsEmpty ? (
              <Link href="/foods" className="btn w-full">
                Go Shopping
              </Link>
            ) : (
              <button className="btn w-full">Checkout</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
