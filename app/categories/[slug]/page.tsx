import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, ArrowLeft } from "lucide-react";

// RENDER METHOD: ISR (Incremental Static Regeneration)
// Combined with generateStaticParams below, this pre-renders paths statically
// and updates them in the background at most every 60 seconds.
export const revalidate = 60;

// PRE-RENDER PATHS
// Informs Next.js at build time which category slugs exist so it can pre-build them.
export async function generateStaticParams() {
  const categories = await prisma.category.findMany();
  return categories.map((cat) => ({
    slug: cat.slug,
  }));
}

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  // CRITICAL Next.js 15 change: params is a Promise and must be awaited.
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      products: {
        include: { category: true },
        orderBy: { id: "asc" },
      },
    },
  });

  if (!category) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Header breadcrumb & info */}
      <div className="space-y-4">
        <Link
          href="/products"
          className="inline-flex items-center text-xs font-semibold text-gray-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          Back to Catalog
        </Link>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-950 dark:text-zinc-50 tracking-tight">
            Category: {category.name}
          </h1>
          <p className="mt-1.5 text-sm text-gray-500 dark:text-zinc-400">
            Pre-rendered statically with generateStaticParams and revalidated every 60 seconds.
          </p>
        </div>
      </div>

      {/* Grid listing */}
      {category.products.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-gray-250 dark:border-zinc-800 rounded-3xl">
          <p className="text-gray-500 dark:text-zinc-400 text-sm">No products in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {category.products.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col bg-white dark:bg-zinc-900/40 rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-900 hover:border-indigo-100 dark:hover:border-indigo-900/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-48 bg-gray-100 dark:bg-zinc-800 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-2xs font-semibold text-indigo-600 dark:text-indigo-400 mb-1">
                    <span>{category.name}</span>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>4.8</span>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    <Link href={`/products/${product.id}`}>{product.name}</Link>
                  </h3>
                  <p className="mt-2 text-2xs text-gray-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-zinc-900/55 flex items-center justify-between">
                  <span className="text-base font-extrabold text-gray-900 dark:text-zinc-100">
                    ${product.price.toFixed(2)}
                  </span>
                  <Link
                    href={`/products/${product.id}`}
                    className="inline-flex items-center justify-center p-2 rounded-lg text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-zinc-800 hover:bg-indigo-600 dark:hover:bg-indigo-600 hover:text-white dark:hover:text-white transition-all cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
