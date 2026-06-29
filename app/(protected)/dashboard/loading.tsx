export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse py-4">
      {/* Small title block */}
      <div className="h-5 w-32 bg-gray-200 dark:bg-zinc-800 rounded" />
      
      {/* Box layout lists */}
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="h-24 bg-gray-100 dark:bg-zinc-900 border border-gray-150/40 dark:border-zinc-850 rounded-xl"
          />
        ))}
      </div>
    </div>
  );
}
