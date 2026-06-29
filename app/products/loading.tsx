export default function ProductsLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* Title Skeleton */}
      <div className="h-8 w-48 bg-gray-200 dark:bg-zinc-800 rounded-lg animate-pulse mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filter Skeleton */}
        <div className="lg:col-span-1">
          <div className="h-64 bg-gray-100 dark:bg-zinc-900 rounded-2xl animate-pulse border border-gray-250/20" />
        </div>

        {/* Products Grid Skeleton */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="border border-gray-100 dark:border-zinc-900 rounded-2xl p-4 space-y-4 animate-pulse"
              >
                <div className="h-44 bg-gray-200 dark:bg-zinc-800 rounded-xl" />
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-2/3" />
                  <div className="h-3 bg-gray-200 dark:bg-zinc-800 rounded w-full" />
                </div>
                <div className="pt-4 border-t border-gray-100 dark:border-zinc-900/50 flex justify-between items-center">
                  <div className="h-5 bg-gray-200 dark:bg-zinc-800 rounded w-1/3" />
                  <div className="h-8 w-8 bg-gray-200 dark:bg-zinc-800 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
