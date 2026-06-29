import { getCurrentUser } from "@/actions/auth";
import { redirect } from "next/navigation";
import { User, Mail, Shield, ArrowLeft } from "lucide-react";
import Link from "next/link";

// RENDER METHOD: SSR (Server-Side Rendering)
export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="p-1.5 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg text-gray-500 hover:text-indigo-650 transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-lg font-bold text-gray-955 dark:text-zinc-50">
            My Profile
          </h1>
          <p className="text-xs text-gray-500 dark:text-zinc-400">
            Manage your personal credentials.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900/40 border border-gray-100 dark:border-zinc-900 rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-indigo-50 dark:bg-zinc-800 rounded-2xl text-indigo-600 dark:text-indigo-400">
            <User className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-950 dark:text-zinc-50">
              {user.name}
            </h2>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-3xs font-semibold bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 uppercase tracking-wider mt-1.5">
              {user.role}
            </span>
          </div>
        </div>

        <div className="border-t border-gray-100 dark:border-zinc-900/80 pt-6 space-y-4 text-xs">
          <div className="flex items-center gap-3.5">
            <Mail className="w-4 h-4 text-gray-400" />
            <div>
              <span className="block text-3xs font-semibold text-gray-400 uppercase tracking-wider">Email Address</span>
              <span className="font-bold text-gray-800 dark:text-zinc-200 mt-0.5 block">{user.email}</span>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <Shield className="w-4 h-4 text-gray-400" />
            <div>
              <span className="block text-3xs font-semibold text-gray-400 uppercase tracking-wider">Permissions Range</span>
              <span className="font-bold text-gray-800 dark:text-zinc-200 mt-0.5 block">
                {user.role === "ADMIN"
                  ? "Read/Write/Delete Admin Rights"
                  : "Standard Customer Shopping Rights"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
