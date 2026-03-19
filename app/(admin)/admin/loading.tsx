export default function AdminLoading() {
  return (
    <div className="space-y-5 animate-pulse">
      {/* Page title skeleton */}
      <div className="space-y-2">
        <div className="h-7 w-40 rounded-lg bg-gray-200 dark:bg-gray-800" />
        <div className="h-4 w-24 rounded bg-gray-100 dark:bg-gray-800/70" />
      </div>

      {/* Content skeleton */}
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm overflow-hidden">
        <div className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 px-5 py-3 flex gap-8">
          {[100, 140, 80, 60].map((w, i) => (
            <div key={i} className={`h-3 w-${w === 100 ? 24 : w === 140 ? 32 : w === 80 ? 20 : 16} rounded bg-gray-200 dark:bg-gray-700`} />
          ))}
        </div>
        {[1, 2, 3, 4].map((row) => (
          <div key={row} className="flex items-center gap-8 px-5 py-4 border-b border-gray-100 dark:border-gray-800 last:border-0">
            <div className="h-4 w-48 rounded bg-gray-100 dark:bg-gray-800" />
            <div className="h-4 w-32 rounded bg-gray-100 dark:bg-gray-800 hidden sm:block" />
            <div className="h-5 w-16 rounded-full bg-gray-100 dark:bg-gray-800" />
            <div className="ml-auto flex gap-2">
              <div className="h-6 w-12 rounded bg-gray-100 dark:bg-gray-800" />
              <div className="h-6 w-14 rounded bg-gray-100 dark:bg-gray-800" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
