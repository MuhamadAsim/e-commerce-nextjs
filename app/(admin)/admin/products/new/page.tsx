import { prisma } from "@/lib/db";
import ProductForm from "@/components/ProductForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// RENDER METHOD: SSR (Server-Side Rendering)
export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const categories = await prisma.category.findMany();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/products"
          className="p-1.5 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg text-gray-500 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-lg font-bold text-gray-955 dark:text-zinc-50">
            Add Product
          </h1>
          <p className="text-xs text-gray-500 dark:text-zinc-400">
            Publish a new item to the store catalog.
          </p>
        </div>
      </div>

      <ProductForm categories={categories} />
    </div>
  );
}
