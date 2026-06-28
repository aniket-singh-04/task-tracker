export default function StatsCards({ stats }) {
  const items = [
    { label: 'Total', value: stats.total },
    { label: 'Todo', value: stats.todo },
    { label: 'In Progress', value: stats['in-progress'] },
    { label: 'Done', value: stats.done },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {items.map((i) => (
        <div
          key={i.label}
          className="bg-white rounded-2xl p-4 border shadow-sm"
        >
          <p className="text-slate-500 text-sm">{i.label}</p>
          <p className="text-2xl font-bold">{i.value}</p>
        </div>
      ))}
    </div>
  )
}