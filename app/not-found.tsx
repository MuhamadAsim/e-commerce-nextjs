import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <h2 className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 tracking-tight sm:text-5xl">
          404
        </h2>
        <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-zinc-100">
          Page Not Found
        </h3>
        <p className="mt-4 text-base text-gray-500 dark:text-zinc-400">
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-500 shadow transition-colors"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}
