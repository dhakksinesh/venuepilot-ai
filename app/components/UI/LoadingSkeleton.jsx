export default function LoadingSkeleton() {
  return (
    <div className="space-y-12">
      <div className="h-12 w-48 bg-black/10 dark:bg-white/10 brutal-border animate-pulse mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-48 bg-white dark:bg-[#1a1a1a] brutal-border brutal-shadow-sm animate-pulse" />
        ))}
      </div>
      <div className="h-64 bg-white dark:bg-[#1a1a1a] brutal-border brutal-shadow animate-pulse" />
    </div>
  );
}
