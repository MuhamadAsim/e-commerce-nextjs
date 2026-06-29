export default function AdminLoading() {
  return (
    <div className="space-y-6 animate-pulse py-4">
      <div className="h-5 w-40 bg-gray-200 dark:bg-zinc-800 rounded" />
      
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-16 bg-gray-100 dark:bg-zinc-900 border border-gray-150/40 dark:border-zinc-850 rounded-xl"
          />
        ))}
      </div>
    </div>
  );
}
