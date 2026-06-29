import { prisma } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";

type RelatedProductsProps = {
  categoryId: number;
  currentProductId: number;
};

export default async function RelatedProducts({ categoryId, currentProductId }: RelatedProductsProps) {
  // STREAMING DEMO: Introduce a artificial database latency of 2.5 seconds.
  // This causes Next.js to stream the rest of the page first, loading this area dynamically once ready.
  await new Promise((resolve) => setTimeout(resolve, 2500));

  const products = await prisma.product.findMany({
    where: {
      categoryId,
      id: { not: currentProductId },
    },
    take: 3,
  });

  if (products.length === 0) return null;

  return (
    <div className="space-y-5 pt-4">
      <h3 className="text-lg font-bold text-gray-950 dark:text-zinc-50">
        You May Also Like
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group flex flex-col bg-white dark:bg-zinc-900/30 rounded-xl overflow-hidden border border-gray-100 dark:border-zinc-900/60 transition-all duration-300 hover:shadow"
          >
            <div className="relative h-36 bg-gray-100 dark:bg-zinc-800 overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="15vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-4 flex-grow flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-gray-900 dark:text-zinc-150 group-hover:text-indigo-600 transition-colors line-clamp-1">
                  {product.name}
                </h4>
                <div className="flex items-center gap-0.5 text-amber-500 mt-1">
                  <Star className="w-2.5 h-2.5 fill-current" />
                  <span className="text-3xs font-semibold text-gray-400">4.8</span>
                </div>
              </div>
              <span className="block mt-2.5 text-xs font-extrabold text-gray-900 dark:text-zinc-100">
                ${product.price.toFixed(2)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function RelatedProductsSkeleton() {
  return (
    <div className="space-y-5 pt-4 animate-pulse">
      <div className="h-5 w-32 bg-gray-200 dark:bg-zinc-800 rounded-lg" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="border border-gray-100 dark:border-zinc-900 rounded-xl p-3 space-y-3"
          >
            <div className="h-28 bg-gray-200 dark:bg-zinc-800 rounded-lg" />
            <div className="space-y-1.5">
              <div className="h-3.5 bg-gray-200 dark:bg-zinc-800 rounded w-2/3" />
              <div className="h-3 bg-gray-200 dark:bg-zinc-800 rounded w-1/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
