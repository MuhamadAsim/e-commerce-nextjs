import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/actions/auth";
import { redirect } from "next/navigation";
import { Calendar, Package, ArrowLeft } from "lucide-react";
import Link from "next/link";

// RENDER METHOD: SSR (Server-Side Rendering)
export const dynamic = "force-dynamic";

export default async function OrdersHistoryPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const orders = await prisma.order.findMany({
    where: { userId: user.userId },
    include: {
      items: {
        include: { product: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="p-1.5 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg text-gray-500 hover:text-indigo-650 transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-lg font-bold text-gray-955 dark:text-zinc-50">
            Orders History
          </h1>
          <p className="text-xs text-gray-500 dark:text-zinc-400">
            Browse your complete purchase history.
          </p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-gray-250 dark:border-zinc-900 rounded-2xl">
          <Package className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-2xs text-gray-500 dark:text-zinc-450">No orders found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white dark:bg-zinc-900/40 border border-gray-100 dark:border-zinc-900 rounded-xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-850 pb-3 flex-wrap gap-2 text-2xs">
                <div className="space-y-0.5">
                  <span className="font-bold text-gray-905 dark:text-zinc-200">Order ID: #{order.id}</span>
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block font-bold text-gray-905 dark:text-zinc-100">${order.total.toFixed(2)}</span>
                  <span className={`inline-block px-2.5 py-0.5 rounded text-3xs font-bold uppercase tracking-wider ${
                    order.status === "PENDING"
                      ? "bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border border-amber-100/30"
                      : "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100/30"
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-2xs">
                    <span className="text-gray-600 dark:text-zinc-350">
                      {item.product.name} <span className="text-gray-400 font-medium">x{item.quantity}</span>
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-zinc-200">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
