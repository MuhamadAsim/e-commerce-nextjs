import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/actions/auth";
import { redirect } from "next/navigation";
import { Calendar, Package } from "lucide-react";

// RENDER METHOD: SSR (Server-Side Rendering)
// Declares this page dynamic to load live user-specific database metrics.
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  // Fetch recent orders for this shopper
  const orders = await prisma.order.findMany({
    where: { userId: user.userId },
    include: {
      items: {
        include: { product: true },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-955 dark:text-zinc-50">
          Welcome back, {user.name}
        </h1>
        <p className="text-xs text-gray-500 dark:text-zinc-400">
          Here is a summary of your recent purchases.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-900 rounded-xl space-y-1">
          <span className="text-3xs font-semibold text-gray-400 uppercase tracking-wider">Account Role</span>
          <p className="text-sm font-bold text-gray-800 dark:text-zinc-200">{user.role}</p>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-900 rounded-xl space-y-1">
          <span className="text-3xs font-semibold text-gray-400 uppercase tracking-wider">User Email</span>
          <p className="text-sm font-bold text-gray-800 dark:text-zinc-200">{user.email}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-900 dark:text-zinc-200">
            Recent Orders
          </h2>
          <Link
            href="/dashboard/orders"
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500"
          >
            All Orders &rarr;
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-10 border border-dashed border-gray-200 dark:border-zinc-900 rounded-2xl">
            <Package className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-2xs text-gray-500 dark:text-zinc-400">You haven&apos;t placed any orders yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white dark:bg-zinc-900/40 border border-gray-100 dark:border-zinc-900 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-center justify-between text-2xs">
                  <div className="space-y-0.5">
                    <span className="font-bold text-gray-900 dark:text-zinc-200">Order #{order.id}</span>
                    <div className="flex items-center gap-1 text-gray-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block font-bold text-gray-900 dark:text-zinc-100">${order.total.toFixed(2)}</span>
                    <span className={`inline-block px-2 py-0.5 rounded text-3xs font-bold ${
                      order.status === "PENDING"
                        ? "bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400"
                        : "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400"
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Ensure Link is imported
import Link from "next/link";
