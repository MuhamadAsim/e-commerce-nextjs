"use client";

import { useCart } from "./CartProvider";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";

type AddToCartButtonProps = {
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
  };
};

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      onClick={handleAdd}
      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all shadow-md cursor-pointer ${
        added
          ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/20"
          : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-950/20"
      }`}
    >
      <ShoppingCart className="w-5 h-5" />
      {added ? "Added to Cart!" : "Add to Cart"}
    </button>
  );
}
