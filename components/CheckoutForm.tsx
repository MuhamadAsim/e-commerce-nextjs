"use client";

import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { createOrderAction } from "@/actions/orders";
import { useRouter } from "next/navigation";
import { CheckCircle } from "lucide-react";

export default function CheckoutForm() {
  const { cart, cartTotal, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [successOrderId, setSuccessOrderId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const items = cart.map((item) => ({
      productId: item.id,
      quantity: item.quantity,
      price: item.price,
    }));

    const res = await createOrderAction(items, cartTotal);
    setLoading(false);

    if (res.success && res.orderId) {
      setSuccessOrderId(res.orderId);
      clearCart();
    } else {
      setError(res.error || "Failed to submit checkout.");
    }
  };

  if (successOrderId) {
    return (
      <div className="text-center py-12 space-y-6">
        <div className="inline-flex p-4 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-455 rounded-full">
          <CheckCircle className="w-12 h-12 animate-bounce" />
        </div>
        <h2 className="text-2xl font-bold text-gray-950 dark:text-zinc-50">Order Placed!</h2>
        <p className="text-xs text-gray-500 dark:text-zinc-400 max-w-sm mx-auto">
          Thank you for your purchase. Your order ID is <span className="font-bold text-indigo-600 dark:text-indigo-400">#{successOrderId}</span>. You can track this in your dashboard.
        </p>
        <button
          onClick={() => {
            router.refresh();
            router.push("/dashboard");
          }}
          className="inline-flex items-center px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm shadow cursor-pointer transition-colors"
        >
          View Dashboard
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleCheckout} className="space-y-6">
      {error && (
        <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-xl text-xs text-rose-600 dark:text-rose-400 font-medium">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-900 dark:text-zinc-150 uppercase tracking-widest border-b border-gray-100 dark:border-zinc-900 pb-2">
          Shipping Address (Simulated)
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            required
            placeholder="First Name"
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="text"
            required
            placeholder="Last Name"
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <input
          type="text"
          required
          placeholder="Street Address line 1"
          className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            required
            placeholder="City"
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="text"
            required
            placeholder="Postal Code"
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-900 dark:text-zinc-150 uppercase tracking-widest border-b border-gray-100 dark:border-zinc-900 pb-2">
          Billing Information (Simulated Sandbox)
        </h3>
        <input
          type="text"
          required
          placeholder="Credit Card Number (e.g. 4111 •••• •••• ••••)"
          className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors shadow shadow-indigo-950/10 cursor-pointer disabled:opacity-50"
      >
        {loading ? "Processing Order..." : `Pay $${cartTotal.toFixed(2)}`}
      </button>
    </form>
  );
}
