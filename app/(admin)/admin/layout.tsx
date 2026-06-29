import Link from "next/link";
import { LayoutDashboard, ListPlus, PlusCircle } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Admin Navigation Sidebar */}
        <aside className="w-full md:w-60 flex-shrink-0">
          <div className="bg-gray-50 dark:bg-zinc-900/40 border border-gray-100 dark:border-zinc-900 p-4 rounded-2xl space-y-4">
            <h2 className="text-2xs font-extrabold text-gray-400 dark:text-zinc-550 uppercase tracking-widest px-3">
              Admin Panel
            </h2>
            <nav className="space-y-1">
              <Link
                href="/admin"
                className="flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold rounded-xl text-gray-700 dark:text-zinc-350 hover:bg-gray-150/50 dark:hover:bg-zinc-800/60 transition-all"
              >
                <LayoutDashboard className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Overview Stats</span>
              </Link>
              <Link
                href="/admin/products"
                className="flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold rounded-xl text-gray-700 dark:text-zinc-350 hover:bg-gray-150/50 dark:hover:bg-zinc-800/60 transition-all"
              >
                <ListPlus className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Manage Products</span>
              </Link>
              <Link
                href="/admin/products/new"
                className="flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold rounded-xl text-gray-700 dark:text-zinc-350 hover:bg-gray-150/50 dark:hover:bg-zinc-800/60 transition-all"
              >
                <PlusCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Add Product</span>
              </Link>
            </nav>
          </div>
        </aside>

        {/* Dynamic content view */}
        <main className="flex-grow min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
