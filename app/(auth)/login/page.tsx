"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { loginAction } from "@/actions/auth";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setError(null);
    const res = await loginAction(data);
    
    if (res.success) {
      // Refresh user state globally in Next.js Server Components (Navbar, etc.)
      router.refresh();
      router.push(res.user?.role === "ADMIN" && callbackUrl === "/dashboard" ? "/admin" : callbackUrl);
    } else {
      setError(res.error || "Invalid credentials. Try admin@nextshop.com or shopper@nextshop.com with password123");
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-zinc-950 p-6 sm:p-8 rounded-3xl border border-gray-150 dark:border-zinc-900/80 shadow-sm">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-950 dark:text-zinc-50 tracking-tight">
            Sign In
          </h2>
          <p className="mt-2 text-xs text-gray-500 dark:text-zinc-400">
            Sign in to access your NextShop dashboard or admin panels.
          </p>
        </div>

        {error && (
          <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-xl text-xs text-rose-600 dark:text-rose-400 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
          {/* Email input */}
          <div className="relative">
            <label htmlFor="email" className="block text-xs font-semibold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input
                id="email"
                type="email"
                {...register("email")}
                className="block w-full rounded-xl bg-white dark:bg-zinc-900 border border-gray-255/80 dark:border-zinc-800 pl-10 pr-4 py-3 text-sm text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="shopper@nextshop.com"
              />
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
            </div>
            {errors.email && <p className="mt-1 text-xs text-rose-550">{errors.email.message}</p>}
          </div>

          {/* Password input */}
          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                {...register("password")}
                className="block w-full rounded-xl bg-white dark:bg-zinc-900 border border-gray-255/80 dark:border-zinc-800 pl-10 pr-10 py-3 text-sm text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="••••••••"
              />
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-650"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-rose-550">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex justify-center items-center px-6 py-3 border border-transparent text-sm font-semibold rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="border-t border-gray-150 dark:border-zinc-900 pt-4 text-center">
          <p className="text-3xs text-gray-400 dark:text-zinc-550 leading-relaxed">
            Demo credentials:<br />
            <strong>shopper@nextshop.com</strong> / password123 (Shopper Account)<br />
            <strong>admin@nextshop.com</strong> / password123 (Admin Account)
          </p>
        </div>
      </div>
    </div>
  );
}
