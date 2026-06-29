import Link from "next/link";
import { ShoppingBag, User } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Dashboard Navigation Sidebar */}
        <aside className="w-full md:w-60 flex-shrink-0">
          <div className="bg-gray-50 dark:bg-zinc-900/40 border border-gray-100 dark:border-zinc-900 p-4 rounded-2xl space-y-4">
            <h2 className="text-2xs font-extrabold text-gray-400 dark:text-zinc-550 uppercase tracking-widest px-3">
              Dashboard
            </h2>
            <nav className="space-y-1">
              <Link
                href="/dashboard"
                className="flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold rounded-xl text-gray-700 dark:text-zinc-350 hover:bg-gray-150/50 dark:hover:bg-zinc-800/60 transition-all"
              >
                <ShoppingBag className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Orders History</span>
              </Link>
              <Link
                href="/dashboard/profile"
                className="flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold rounded-xl text-gray-700 dark:text-zinc-350 hover:bg-gray-150/50 dark:hover:bg-zinc-800/60 transition-all"
              >
                <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>My Profile</span>
              </Link>
            </nav>
          </div>
        </aside>

        {/* Sub-view Area */}
        <main className="flex-grow min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
