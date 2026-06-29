import CheckoutForm from "@/components/CheckoutForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// RENDER METHOD: SSR (Server-Side Rendering)
// Opts in to server execution on each request by using force-dynamic segment settings.
export const dynamic = "force-dynamic";

export default function CheckoutPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Back button */}
      <div className="flex items-center">
        <Link
          href="/cart"
          className="inline-flex items-center text-xs font-semibold text-gray-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          Back to Cart
        </Link>
      </div>

      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-gray-955 dark:text-zinc-50 tracking-tight">
          Secure Checkout
        </h1>
        <p className="mt-1.5 text-sm text-gray-500 dark:text-zinc-400">
          Complete your mock transaction. Orders are stored in the SQLite database.
        </p>
      </div>

      <div className="border border-gray-105 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-6 sm:p-8 rounded-2xl shadow-sm">
        <CheckoutForm />
      </div>
    </div>
  );
}
