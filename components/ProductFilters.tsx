"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useTransition, useState, useEffect } from "react";
import { Search } from "lucide-react";

type Category = {
  id: number;
  name: string;
  slug: string;
};

type ProductFiltersProps = {
  categories: Category[];
};

export default function ProductFilters({ categories }: ProductFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [search, setSearch] = useState(searchParams.get("search") || "");

  // Sync state with URL when browser history changes
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    // Reset page index on filter edits
    if (key !== "page") {
      params.delete("page");
    }

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters("search", search);
  };

  return (
    <div className="bg-gray-50 dark:bg-zinc-900/50 p-5 rounded-2xl border border-gray-100 dark:border-zinc-900/80 space-y-5">
      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 text-sm text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all"
        />
        <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
      </form>

      {/* Category List */}
      <div>
        <label className="block text-3xs font-semibold text-gray-400 dark:text-zinc-500 uppercase tracking-widest mb-2.5">
          Filter by Category
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => updateFilters("category", "")}
            className={`px-3 py-1.5 rounded-lg text-2xs font-semibold transition-all cursor-pointer ${
              !searchParams.get("category")
                ? "bg-indigo-600 text-white"
                : "bg-white dark:bg-zinc-950 text-gray-600 dark:text-zinc-300 border border-gray-200 dark:border-zinc-850 hover:bg-gray-50 dark:hover:bg-zinc-900"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => updateFilters("category", cat.slug)}
              className={`px-3 py-1.5 rounded-lg text-2xs font-semibold transition-all cursor-pointer ${
                searchParams.get("category") === cat.slug
                  ? "bg-indigo-600 text-white"
                  : "bg-white dark:bg-zinc-950 text-gray-600 dark:text-zinc-300 border border-gray-200 dark:border-zinc-850 hover:bg-gray-50 dark:hover:bg-zinc-900"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Sort Select */}
      <div>
        <label className="block text-3xs font-semibold text-gray-400 dark:text-zinc-500 uppercase tracking-widest mb-2">
          Sort catalog
        </label>
        <select
          value={searchParams.get("sort") || "createdAt_desc"}
          onChange={(e) => updateFilters("sort", e.target.value)}
          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 text-xs text-gray-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
        >
          <option value="createdAt_desc">Latest Products</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="name_asc">Name: A to Z</option>
        </select>
      </div>

      {isPending && (
        <div className="text-2xs text-indigo-600 dark:text-indigo-400 animate-pulse text-center">
          Filtering catalog...
        </div>
      )}
    </div>
  );
}
