export default function LoadingSkeleton() {
  return (
    <div className="space-y-3" aria-label="Loading tasks">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-100 via-white to-slate-100"
        />
      ))}
    </div>
  )
}
