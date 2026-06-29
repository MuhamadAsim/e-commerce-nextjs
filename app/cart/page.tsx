"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/CartProvider";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";

// RENDER METHOD: CSR (Client-Side Rendering)
// This page runs entirely on the client because it reads shopping cart items
// from the browser's local state. Thus, we mark it with "use client".
export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="inline-flex p-4 bg-gray-50 dark:bg-zinc-900 text-gray-400 dark:text-zinc-500 rounded-full">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-2xl font-bold text-gray-950 dark:text-zinc-50">Your cart is empty</h2>
        <p className="text-sm text-gray-500 dark:text-zinc-400 max-w-sm mx-auto">
          Add items to your cart from our products page.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm shadow cursor-pointer transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <h1 className="text-3xl font-extrabold text-gray-950 dark:text-zinc-50 tracking-tight">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items list */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 bg-white dark:bg-zinc-900/40 p-4 rounded-2xl border border-gray-100 dark:border-zinc-900"
            >
              <div className="relative w-20 h-20 bg-gray-100 dark:bg-zinc-800 rounded-xl overflow-hidden flex-shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
              </div>

              <div className="flex-grow min-w-0">
                <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100 truncate hover:text-indigo-600 transition-colors">
                  <Link href={`/products/${item.id}`}>{item.name}</Link>
                </h3>
                <span className="block mt-1 text-xs text-gray-500 dark:text-zinc-450">
                  ${item.price.toFixed(2)} each
                </span>

                <div className="mt-3 flex items-center gap-4">
                  {/* Quantity selector */}
                  <div className="flex items-center border border-gray-200 dark:border-zinc-800 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1.5 hover:bg-gray-50 dark:hover:bg-zinc-850 text-gray-500 dark:text-zinc-400 cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-semibold text-gray-800 dark:text-zinc-200">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1.5 hover:bg-gray-50 dark:hover:bg-zinc-850 text-gray-500 dark:text-zinc-400 cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-rose-500 hover:text-rose-600 dark:text-rose-450 dark:hover:text-rose-450 transition-colors cursor-pointer"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="text-right text-sm font-bold text-gray-950 dark:text-zinc-50 flex-shrink-0">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary panel */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 dark:bg-zinc-900/40 p-6 rounded-2xl border border-gray-100 dark:border-zinc-900/80 space-y-6">
            <h2 className="text-lg font-bold text-gray-950 dark:text-zinc-50">Order Summary</h2>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-gray-500 dark:text-zinc-450">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900 dark:text-zinc-200">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500 dark:text-zinc-450">
                <span>Shipping</span>
                <span className="font-semibold text-gray-900 dark:text-zinc-200">Free</span>
              </div>
              <div className="border-t border-gray-150 dark:border-zinc-805 my-3 pt-3 flex justify-between text-sm font-extrabold text-gray-950 dark:text-zinc-50">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors shadow shadow-indigo-950/10 cursor-pointer"
            >
              Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
