"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";

export default function CartItem({ item, onDelete }) {
  return (
    <div className="flex items-center gap-3 p-4 hover:bg-base-200 transition">
      <div className="relative h-16 w-16 rounded-lg overflow-hidden border-2 border-primary">
        <Image
          src={item.foodImg}
          alt={item.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex-1">
        <p className="text-sm font-medium text-primary line-clamp-1">
          {item.title}
        </p>
        <p className="text-xs text-secondary">{item.category}</p>
        <p className="text-sm font-semibold text-primary">৳ {item.price}</p>
      </div>

      <button className="btn btn-xs" onClick={onDelete}>
        <Trash2 className="w-5 fill-primary" />
      </button>
    </div>
  );
}
