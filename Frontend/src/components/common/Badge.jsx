import clsx from 'clsx'

export default function Badge({ children, color }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium capitalize',
        {
          low: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
          medium: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
          high: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
          todo: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
          'in-progress': 'bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200',
          done: 'bg-teal-50 text-teal-700 ring-1 ring-teal-200',
        }[color],
      )}
    >
      {children}
    </span>
  )
}
