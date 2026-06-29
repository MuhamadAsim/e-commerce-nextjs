import { prisma } from "@/lib/db";
import { DollarSign, ShoppingCart, Users, Package } from "lucide-react";

// RENDER METHOD: SSR (Server-Side Rendering)
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  // Aggregate stats directly from Prisma
  const totalProducts = await prisma.product.count();
  const totalUsers = await prisma.user.count();
  const orders = await prisma.order.findMany();
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-955 dark:text-zinc-50">
          Admin Overview
        </h1>
        <p className="text-xs text-gray-500 dark:text-zinc-400">
          Real-time aggregates of database metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Earnings */}
        <div className="bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-900 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-3xs font-semibold uppercase tracking-wider">Total Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-xl font-extrabold text-gray-900 dark:text-zinc-100">${totalRevenue.toFixed(2)}</p>
        </div>

        {/* Orders count */}
        <div className="bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-900 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-3xs font-semibold uppercase tracking-wider">Orders Placed</span>
            <ShoppingCart className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-xl font-extrabold text-gray-900 dark:text-zinc-100">{totalOrders}</p>
        </div>

        {/* Users count */}
        <div className="bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-900 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-3xs font-semibold uppercase tracking-wider">Active Accounts</span>
            <Users className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-xl font-extrabold text-gray-900 dark:text-zinc-100">{totalUsers}</p>
        </div>

        {/* Catalog items */}
        <div className="bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-900 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-3xs font-semibold uppercase tracking-wider">Catalog Size</span>
            <Package className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-xl font-extrabold text-gray-900 dark:text-zinc-100">{totalProducts}</p>
        </div>
      </div>
    </div>
  );
}
