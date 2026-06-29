import { prisma } from "@/lib/db";
import { Prisma } from "@prisma/client";
import ProductFilters from "@/components/ProductFilters";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight, ArrowLeft } from "lucide-react";

// RENDER METHOD: ISR (Incremental Static Regeneration)
// Next.js will cache this page statically and revalidate it in the background
// at most once every 60 seconds when new requests come in.
export const revalidate = 60;

type PageProps = {
  searchParams: Promise<{
    search?: string;
    category?: string;
    sort?: string;
    page?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: PageProps) {
  // CRITICAL Next.js 15 change: searchParams properties are now Promises and must be awaited.
  const resolvedParams = await searchParams;
  const search = resolvedParams.search || "";
  const categorySlug = resolvedParams.category || "";
  const sort = resolvedParams.sort || "createdAt_desc";
  const currentPage = parseInt(resolvedParams.page || "1", 10);
  const itemsPerPage = 6;

  // Sorting parser
  let orderBy: Prisma.ProductOrderByWithRelationInput = { createdAt: "desc" };
  if (sort === "price_asc") {
    orderBy = { price: "asc" };
  } else if (sort === "price_desc") {
    orderBy = { price: "desc" };
  } else if (sort === "name_asc") {
    orderBy = { name: "asc" };
  }

  // Filter queries
  const where: Prisma.ProductWhereInput = {};
  if (search) {
    where.name = { contains: search };
  }
  if (categorySlug) {
    where.category = { slug: categorySlug };
  }

  // Run Prisma database queries on the server
  const totalCount = await prisma.product.count({ where });
  const products = await prisma.product.findMany({
    where,
    orderBy,
    skip: (currentPage - 1) * itemsPerPage,
    take: itemsPerPage,
    include: { category: true },
  });

  const categories = await prisma.category.findMany();
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const getPageLink = (pageNumber: number) => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (categorySlug) params.set("category", categorySlug);
    if (sort) params.set("sort", sort);
    params.set("page", pageNumber.toString());
    return `/products?${params.toString()}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-950 dark:text-zinc-50 tracking-tight">
          Explore Our Catalog
        </h1>
        <p className="mt-1.5 text-sm text-gray-500 dark:text-zinc-400">
          Incremental Static Regeneration (ISR) is set to revalidate cache segments every 60 seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1">
          <ProductFilters categories={categories} />
        </div>

        {/* Listings Panel */}
        <div className="lg:col-span-3 space-y-8">
          {products.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-gray-200 dark:border-zinc-800 rounded-3xl">
              <p className="text-gray-500 dark:text-zinc-400 text-sm">No items found matching your filter criteria.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {products.map((product) => (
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
                          <span>{product.category.name}</span>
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

              {/* Pagination UI */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between border-t border-gray-105 dark:border-zinc-900 pt-6">
                  <div>
                    <p className="text-2xs text-gray-500 dark:text-zinc-450">
                      Showing page <span className="font-semibold text-gray-900 dark:text-zinc-100">{currentPage}</span> of{" "}
                      <span className="font-semibold text-gray-900 dark:text-zinc-100">{totalPages}</span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {currentPage > 1 ? (
                      <Link
                        href={getPageLink(currentPage - 1)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-gray-250 dark:border-zinc-800 rounded-xl text-2xs font-semibold text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Previous
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-gray-100 dark:border-zinc-900 rounded-xl text-2xs font-semibold text-gray-300 dark:text-zinc-700 cursor-not-allowed">
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Previous
                      </span>
                    )}

                    {currentPage < totalPages ? (
                      <Link
                        href={getPageLink(currentPage + 1)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-gray-250 dark:border-zinc-800 rounded-xl text-2xs font-semibold text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors"
                      >
                        Next
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-gray-100 dark:border-zinc-900 rounded-xl text-2xs font-semibold text-gray-300 dark:text-zinc-700 cursor-not-allowed">
                        Next
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
