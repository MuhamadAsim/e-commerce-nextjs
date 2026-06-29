import { prisma } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";
import DeleteProductButton from "@/components/DeleteProductButton";
import { Edit, Plus } from "lucide-react";

// RENDER METHOD: SSR (Server-Side Rendering)
export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-955 dark:text-zinc-50">
            Manage Products
          </h1>
          <p className="text-xs text-gray-500 dark:text-zinc-400">
            Catalog CRUD operations powered by Server Actions.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-xs shadow transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </Link>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-900 rounded-xl overflow-hidden">
        <div className="overflow-x-auto font-sans">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 dark:bg-zinc-800/40 text-gray-400 dark:text-zinc-500 font-semibold border-b border-gray-100 dark:border-zinc-900/50">
                <th className="p-4">Product Details</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-zinc-900/55">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-800/10">
                  <td className="p-4 flex items-center gap-3">
                    <div className="relative w-9 h-9 bg-gray-100 dark:bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                    <span className="font-bold text-gray-900 dark:text-zinc-200 line-clamp-1">
                      {product.name}
                    </span>
                  </td>
                  <td className="p-4 text-gray-500 dark:text-zinc-400 font-medium">
                    {product.category.name}
                  </td>
                  <td className="p-4 font-bold text-gray-900 dark:text-zinc-200">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="p-4 font-medium">
                    <span className={product.inventory > 0 ? "text-gray-905 dark:text-zinc-300" : "text-rose-500 font-bold"}>
                      {product.inventory}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="inline-flex p-1.5 rounded-lg text-indigo-650 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-zinc-800 transition-colors"
                      aria-label="Edit product"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    <DeleteProductButton id={product.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
