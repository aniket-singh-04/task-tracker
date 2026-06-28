import { FiCheckCircle, FiClock, FiFlag } from 'react-icons/fi'

export default function StatsCards({ stats }) {
  const items = [
    { label: 'All tasks', value: stats.total, icon: FiFlag, tone: 'bg-indigo-50 text-indigo-600' },
    { label: 'Ready next', value: stats.todo, icon: FiClock, tone: 'bg-amber-50 text-amber-600' },
    { label: 'In motion', value: stats['in-progress'], icon: FiClock, tone: 'bg-cyan-50 text-cyan-700' },
    { label: 'Completed', value: stats.done, icon: FiCheckCircle, tone: 'bg-emerald-50 text-emerald-600' },
  ]

  return (
    <section className="mb-7 grid grid-cols-2 gap-3 md:grid-cols-4" aria-label="Task overview">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-200/50 sm:p-5"
        >
          <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${item.tone}`}>
            <item.icon />
          </div>
          <p className="text-2xl font-semibold tracking-tight text-[#172554]">{item.value}</p>
          <p className="mt-0.5 text-sm text-slate-500">{item.label}</p>
        </div>
      ))}
    </section>
  )
}
