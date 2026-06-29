import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-zinc-950 border-t border-gray-100 dark:border-zinc-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
        <div className="text-gray-500 dark:text-zinc-400 text-sm">
          &copy; {new Date().getFullYear()} NextShop MVP. Built with Next.js 15.
        </div>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link href="/about" className="text-gray-400 dark:text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 text-sm transition-colors">
            About Us
          </Link>
          <Link href="/contact" className="text-gray-400 dark:text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 text-sm transition-colors">
            Contact
          </Link>
          <Link href="/docs/introduction" className="text-gray-400 dark:text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 text-sm transition-colors">
            Documentation
          </Link>
        </div>
      </div>
    </footer>
  );
}
