import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/db";
import NewsletterForm from "@/components/NewsletterForm";
import { ArrowRight, Star, ShieldCheck, Truck, RotateCcw } from "lucide-react";

// RENDER METHOD: SSG (Static Site Generation)
// This page fetches items that do not rely on user session or dynamic search filters.
// Next.js will build this page statically at build time. We use segment configuration to force it:
export const dynamic = "force-static";

export default async function HomePage() {
  // Direct Prisma database query run on the server side
  const products = await prisma.product.findMany({
    take: 3,
    orderBy: { id: "asc" },
  });

  const categories = await prisma.category.findMany();

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-b from-indigo-50/40 via-white to-white dark:from-zinc-900/40 dark:via-zinc-950 dark:to-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30">
            ✨ Introducing NextShop MVP
          </span>
          <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-900 dark:from-zinc-100 dark:via-indigo-300 dark:to-zinc-100 leading-tight">
            Premium Goods, Modern Tech
          </h1>
          <p className="mt-6 text-base sm:text-lg text-gray-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Discover a hand-curated catalog of electronics, clothing, and home equipment. Built on Next.js 15 App Router, Prisma, SQLite, and Tailwind.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 text-sm font-semibold rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 shadow-md hover:shadow-indigo-600/10 dark:shadow-indigo-900/20 transition-all cursor-pointer"
            >
              Shop Catalog
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center px-6 py-3 border border-gray-200 dark:border-zinc-800 text-sm font-semibold rounded-xl text-gray-600 dark:text-zinc-300 bg-white/50 dark:bg-zinc-900/50 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Category List (SSG) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center sm:text-left mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950 dark:text-zinc-50">
            Shop by Category
          </h2>
          <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400">
            Browse our top selected categories.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group relative h-40 rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-900 flex items-center justify-center p-6 bg-gradient-to-br from-indigo-50/20 to-white dark:from-zinc-900 dark:to-zinc-900/30 hover:border-indigo-100 dark:hover:border-indigo-900/40 hover:shadow-md transition-all duration-300"
            >
              <div className="absolute inset-0 bg-radial from-indigo-500/5 via-transparent to-transparent group-hover:scale-110 transition-transform duration-500" />
              <div className="text-center relative z-10">
                <span className="text-lg font-bold text-gray-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {category.name}
                </span>
                <span className="block mt-1.5 text-2xs font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                  Explore Products &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Listing (SSG) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950 dark:text-zinc-50">
              Featured Products
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400">
              Check out our best-selling featured items.
            </p>
          </div>
          <Link
            href="/products"
            className="hidden sm:inline-flex items-center text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500"
          >
            All Products &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col bg-white dark:bg-zinc-900/40 rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-900 hover:border-indigo-100 dark:hover:border-indigo-900/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-56 bg-gray-100 dark:bg-zinc-800 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-2xs font-semibold text-indigo-600 dark:text-indigo-400 mb-1.5">
                    <span>In Stock</span>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      <Star className="w-3 h-3 fill-current" />
                      <span>4.9</span>
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    <Link href={`/products/${product.id}`}>{product.name}</Link>
                  </h3>
                  <p className="mt-2 text-xs text-gray-500 dark:text-zinc-400 line-clamp-2">
                    {product.description}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-zinc-800/80 flex items-center justify-between">
                  <span className="text-lg font-extrabold text-gray-900 dark:text-zinc-100">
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
      </section>

      {/* Benefits Grids */}
      <section className="bg-gray-50 dark:bg-zinc-900/20 border-y border-gray-100 dark:border-zinc-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-indigo-50 dark:bg-zinc-900 rounded-xl text-indigo-600 dark:text-indigo-400">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-zinc-100 text-sm">Free Global Delivery</h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-zinc-400">Free priority shipping on all customer store orders above $150.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-indigo-50 dark:bg-zinc-900 rounded-xl text-indigo-600 dark:text-indigo-400">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-zinc-100 text-sm">30-Day Moneyback Guarantee</h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-zinc-400">Not satisfied? Return products with free pre-paid return labels.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-indigo-50 dark:bg-zinc-900 rounded-xl text-indigo-600 dark:text-indigo-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-zinc-100 text-sm">Secure Data Encryption</h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-zinc-400">Checkout operations are secured by advanced AES protocols.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-900 to-black text-white p-8 sm:p-12 text-center shadow-xl dark:shadow-indigo-950/10 border border-zinc-800">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent" />
          <div className="relative z-10 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Unlock 10% Off Your Next Purchase
            </h2>
            <p className="mt-3 text-zinc-400 text-xs sm:text-sm leading-relaxed">
              Subscribe to our newsletter. Be the first to receive updates on flash sales, new catalog arrivals, and exclusive discounts.
            </p>
            <div className="mt-6">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
