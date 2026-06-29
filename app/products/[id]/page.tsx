import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import AddToCartButton from "@/components/AddToCartButton";
import RelatedProducts, { RelatedProductsSkeleton } from "./RelatedProducts";
import { Star, ShieldCheck, ArrowLeft, RefreshCw } from "lucide-react";
import type { Metadata } from "next";

// RENDER METHOD: SSR (Server-Side Rendering)
// By using dynamic = "force-dynamic", we ensure Next.js runs this page on every single request.
// This is perfect for details pages where stock and prices must reflect live database metrics.
export const dynamic = "force-dynamic";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

// DYNAMIC METADATA GENERATION
// Awaits the dynamic parameters Promise and generates descriptive SEO titles dynamically.
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id, 10);

  if (isNaN(id)) {
    return { title: "Invalid Product | NextShop" };
  }

  const product = await prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    return { title: "Product Not Found | NextShop" };
  }

  return {
    title: `${product.name} | NextShop`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  // CRITICAL Next.js 15 change: params is a Promise and must be awaited.
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id, 10);

  if (isNaN(id)) {
    notFound();
  }

  const product = await prisma.product.findUnique({
    where: { id },
    include: { category: true },
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      {/* Go Back Header */}
      <div className="flex items-center">
        <Link
          href="/products"
          className="inline-flex items-center text-xs font-semibold text-gray-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          Back to Catalog
        </Link>
      </div>

      {/* Main Details Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Optimize Next.js Image */}
        <div className="relative h-96 md:h-[480px] bg-gray-50 dark:bg-zinc-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-zinc-900/60 shadow-sm">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Info Column */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-3xs font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100/65 dark:border-indigo-900/20">
              {product.category.name}
            </span>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-950 dark:text-zinc-50 tracking-tight leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-0.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs text-gray-500 dark:text-zinc-400 font-medium">
                (42 customer reviews)
              </span>
            </div>

            <div className="text-2xl font-extrabold text-gray-950 dark:text-zinc-50">
              ${product.price.toFixed(2)}
            </div>

            <p className="text-sm text-gray-600 dark:text-zinc-350 leading-relaxed border-t border-gray-100 dark:border-zinc-900/80 pt-4">
              {product.description}
            </p>
          </div>

          <div className="space-y-4 border-t border-gray-100 dark:border-zinc-900/80 pt-6">
            <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-zinc-400">
              <span className="font-semibold text-gray-900 dark:text-zinc-200">Inventory Status:</span>
              {product.inventory > 0 ? (
                <span className="text-emerald-600 font-bold">{product.inventory} Available</span>
              ) : (
                <span className="text-rose-600 font-bold">Out of Stock</span>
              )}
            </div>

            {/* Client Add To Cart */}
            {product.inventory > 0 && (
              <AddToCartButton
                product={{
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                }}
              />
            )}

            {/* Badges / Commitments */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 dark:border-zinc-900/50">
              <div className="flex items-center gap-2 text-3xs font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>2 Year Warranty</span>
              </div>
              <div className="flex items-center gap-2 text-3xs font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
                <RefreshCw className="w-4 h-4 text-indigo-600 animate-spin-slow" />
                <span>Hassle-free Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section utilizing streaming */}
      <div className="border-t border-gray-100 dark:border-zinc-900/80 pt-10">
        <Suspense fallback={<RelatedProductsSkeleton />}>
          <RelatedProducts categoryId={product.categoryId} currentProductId={product.id} />
        </Suspense>
      </div>
    </div>
  );
}
