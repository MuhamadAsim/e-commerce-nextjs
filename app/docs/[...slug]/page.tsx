import Link from "next/link";
import { ChevronRight, BookOpen } from "lucide-react";

type DocsPageProps = {
  params: Promise<{ slug: string[] }>;
};

export default async function DocsPage({ params }: DocsPageProps) {
  // CRITICAL Next.js 15: params is a Promise and must be awaited.
  const resolvedParams = await params;
  const slug = resolvedParams.slug || [];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center space-x-2 text-xs font-semibold text-gray-500 dark:text-zinc-400">
        <Link href="/" className="hover:text-indigo-600">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <Link href="/docs/introduction" className="hover:text-indigo-600">Docs</Link>
        {slug.map((segment, index) => {
          const path = `/docs/${slug.slice(0, index + 1).join("/")}`;
          const isLast = index === slug.length - 1;
          const displayLabel = segment.charAt(0).toUpperCase() + segment.slice(1).replace("-", " ");
          
          return (
            <div key={index} className="flex items-center space-x-2">
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              {isLast ? (
                <span className="text-gray-900 dark:text-zinc-100 font-bold">{displayLabel}</span>
              ) : (
                <Link href={path} className="hover:text-indigo-600">{displayLabel}</Link>
              )}
            </div>
          );
        })}
      </nav>

      {/* Docs layout block */}
      <div className="border border-gray-100 dark:border-zinc-900 bg-gray-50/50 dark:bg-zinc-900/10 rounded-3xl p-8 space-y-6">
        <div className="flex items-center gap-3 text-indigo-600 dark:text-indigo-400">
          <BookOpen className="w-8 h-8" />
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-950 dark:text-zinc-50 capitalize">
            {slug[slug.length - 1]?.replace("-", " ") || "Introduction"}
          </h1>
        </div>

        <p className="text-sm text-gray-600 dark:text-zinc-300 leading-relaxed">
          Welcome to the NextShop developer documentation module. This page dynamically captures catch-all parameters
          under the path: <code className="bg-gray-150 dark:bg-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs text-indigo-600 dark:text-indigo-400">/docs/{slug.join("/")}</code>.
        </p>

        <div className="space-y-4 pt-6 border-t border-gray-150 dark:border-zinc-900 text-sm">
          <h2 className="font-bold text-gray-900 dark:text-zinc-100 text-xs uppercase tracking-wider">Available Pages:</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/docs/introduction" className="p-4 bg-white dark:bg-zinc-950 border border-gray-105 dark:border-zinc-900 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-500/50 transition-all">
              <span className="font-bold block text-sm text-gray-900 dark:text-zinc-100">Introduction</span>
              <span className="text-2xs text-gray-400 dark:text-zinc-500 mt-1 block">Project architectural layout and rules.</span>
            </Link>
            <Link href="/docs/features/routing" className="p-4 bg-white dark:bg-zinc-950 border border-gray-105 dark:border-zinc-900 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-500/50 transition-all">
              <span className="font-bold block text-sm text-gray-900 dark:text-zinc-100">Routing System</span>
              <span className="text-2xs text-gray-400 dark:text-zinc-500 mt-1 block">Catch-all, dynamic routing, and groups.</span>
            </Link>
            <Link href="/docs/features/rendering" className="p-4 bg-white dark:bg-zinc-950 border border-gray-105 dark:border-zinc-900 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-500/50 transition-all">
              <span className="font-bold block text-sm text-gray-900 dark:text-zinc-100">Rendering Paradigms</span>
              <span className="text-2xs text-gray-400 dark:text-zinc-500 mt-1 block">Detailed SSG, SSR, ISR, and CSR setups.</span>
            </Link>
            <Link href="/docs/features/auth" className="p-4 bg-white dark:bg-zinc-950 border border-gray-105 dark:border-zinc-900 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-500/50 transition-all">
              <span className="font-bold block text-sm text-gray-900 dark:text-zinc-100">Middleware Security</span>
              <span className="text-2xs text-gray-400 dark:text-zinc-500 mt-1 block">Path verification using Edge-compat Jose JWT.</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
