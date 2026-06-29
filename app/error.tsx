"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global boundary caught error:", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-zinc-100 tracking-tight">
          Something went wrong!
        </h2>
        <p className="mt-4 text-base text-gray-500 dark:text-zinc-400">
          An unexpected application error occurred. We have logged this event and are looking into it.
        </p>
        {error.digest && (
          <p className="mt-2 text-xs font-mono text-gray-400 dark:text-zinc-500">
            Error digest: {error.digest}
          </p>
        )}
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => reset()}
            className="inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-500 cursor-pointer shadow transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center px-5 py-2.5 border border-gray-300 dark:border-zinc-700 text-sm font-semibold rounded-lg text-gray-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
