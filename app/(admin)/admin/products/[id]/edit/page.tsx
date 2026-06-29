import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import ProductForm from "@/components/ProductForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// RENDER METHOD: SSR (Server-Side Rendering)
export const dynamic = "force-dynamic";

type EditProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditProductPage({ params }: EditProductPageProps) {
  // CRITICAL Next.js 15 change: params is a Promise and must be awaited.
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id, 10);

  if (isNaN(id)) {
    notFound();
  }

  const [product, categories] = await Promise.all([
    prisma.product.findUnique({ where: { id } }),
    prisma.category.findMany(),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/products"
          className="p-1.5 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg text-gray-500 hover:text-indigo-650 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-lg font-bold text-gray-955 dark:text-zinc-50">
            Edit Product
          </h1>
          <p className="text-xs text-gray-500 dark:text-zinc-400">
            Update properties for catalog item #{id}.
          </p>
        </div>
      </div>

      <ProductForm categories={categories} initialProduct={product} />
    </div>
  );
}
