"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import ThemeToggle from "./ThemeToggle";
import { ShoppingCart, User, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { logoutAction } from "@/actions/auth";
import { useRouter } from "next/navigation";

type NavbarProps = {
  currentUser: {
    userId: number;
    email: string;
    name: string;
    role: string;
  } | null;
};

export default function Navbar({ currentUser }: NavbarProps) {
  const { cartCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    await logoutAction();
    router.refresh();
    router.push("/");
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-zinc-950/80 border-b border-gray-100 dark:border-zinc-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-indigo-600 dark:text-indigo-400 tracking-tight">
              NextShop
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-sm text-gray-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium">
              Products
            </Link>
            <Link href="/about" className="text-sm text-gray-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium">
              About
            </Link>
            <Link href="/contact" className="text-sm text-gray-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium">
              Contact
            </Link>
            <Link href="/docs/introduction" className="text-sm text-gray-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium">
              Docs
            </Link>
          </div>

          {/* Right Menu Items */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            
            {/* Cart Link */}
            <Link href="/cart" className="relative p-2 text-gray-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Auth Info */}
            {currentUser ? (
              <div className="flex items-center space-x-4">
                <Link
                  href={currentUser.role === "ADMIN" ? "/admin" : "/dashboard"}
                  className="flex items-center space-x-1 text-sm text-gray-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium"
                >
                  <User className="w-4 h-4" />
                  <span>{currentUser.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-500 hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400 cursor-pointer"
                  aria-label="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg shadow-sm transition-all"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Actions */}
          <div className="md:hidden flex items-center space-x-3">
            <ThemeToggle />
            
            <Link href="/cart" className="relative p-2 text-gray-700 dark:text-zinc-300">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 pt-2 pb-4 space-y-1">
          <Link href="/products" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-900" onClick={() => setIsOpen(false)}>
            Products
          </Link>
          <Link href="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-900" onClick={() => setIsOpen(false)}>
            About
          </Link>
          <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-900" onClick={() => setIsOpen(false)}>
            Contact
          </Link>
          <Link href="/docs/introduction" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-900" onClick={() => setIsOpen(false)}>
            Docs
          </Link>
          
          <div className="border-t border-gray-100 dark:border-zinc-800 my-2 pt-2">
            {currentUser ? (
              <div className="space-y-2 px-3">
                <div className="text-sm font-semibold text-gray-700 dark:text-zinc-300">
                  Signed in as: <span className="text-indigo-600 dark:text-indigo-400">{currentUser.name}</span>
                </div>
                <Link
                  href={currentUser.role === "ADMIN" ? "/admin" : "/dashboard"}
                  className="block text-sm font-medium text-gray-600 dark:text-zinc-400 hover:text-indigo-600"
                  onClick={() => setIsOpen(false)}
                >
                  {currentUser.role === "ADMIN" ? "Admin Panel" : "My Dashboard"}
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="w-full text-left text-sm font-medium text-red-600 hover:text-red-500 py-1"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="block text-center text-base font-medium text-white bg-indigo-600 hover:bg-indigo-500 py-2 rounded-lg"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
