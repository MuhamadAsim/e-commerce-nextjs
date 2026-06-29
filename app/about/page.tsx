// RENDER METHOD: SSG (Static Site Generation)
// This page does not rely on query parameters or live data changes. It compiles statically.
export const dynamic = "force-static";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 dark:text-zinc-50">
          About NextShop
        </h1>
        <p className="mt-3 text-sm text-gray-500 dark:text-zinc-400 max-w-lg mx-auto">
          A showcase application built to demonstrate the capabilities of Next.js 15 App Router.
        </p>
      </div>

      <div className="border border-gray-100 dark:border-zinc-900 bg-gray-50/50 dark:bg-zinc-900/10 rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-gray-600 dark:text-zinc-300 leading-relaxed">
        <p>
          NextShop is built as a developer learning reference, demonstrating how a single web application can efficiently use different rendering methodologies depending on the page requirements:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div className="space-y-1">
            <h3 className="font-bold text-gray-900 dark:text-zinc-100 text-sm">Static Rendering (SSG)</h3>
            <p className="text-xs text-gray-500 dark:text-zinc-400">
              The Home, About, and Contact pages compile to static HTML at build time. Ideal for pages that change infrequently, offering immediate load times.
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-gray-900 dark:text-zinc-100 text-sm">Incremental Static Regeneration (ISR)</h3>
            <p className="text-xs text-gray-500 dark:text-zinc-400">
              The catalog page (`/products`) and category listings revalidate every 60 seconds. New DB entries appear without rebuilds.
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-gray-900 dark:text-zinc-100 text-sm">Server-Side Rendering (SSR)</h3>
            <p className="text-xs text-gray-500 dark:text-zinc-400">
              The Product Details page and user Dashboards are generated on each request. Fetches the latest database data and verifies user session cookies.
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-gray-900 dark:text-zinc-100 text-sm">Client-Side Rendering (CSR)</h3>
            <p className="text-xs text-gray-500 dark:text-zinc-400">
              Interactive components like the Theme Toggle, Search Filters, and the Shopping Cart manage local states in client memory.
            </p>
          </div>
        </div>

        <p className="pt-4 border-t border-gray-100 dark:border-zinc-800">
          NextShop demonstrates how these architectures interoperate seamlessly, resulting in outstanding performance, robust SEO, and clean, modular code.
        </p>
      </div>
    </div>
  );
}
