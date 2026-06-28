import clsx from 'clsx'

export default function Badge({ children, color }) {
  return (
    <span
      className={clsx(
        'px-2 py-1 rounded-full text-xs font-semibold',
        {
          low: 'bg-green-100 text-green-700',
          medium: 'bg-yellow-100 text-yellow-700',
          high: 'bg-red-100 text-red-700',
          todo: 'bg-slate-100 text-slate-600',
          'in-progress': 'bg-blue-100 text-blue-700',
          done: 'bg-emerald-100 text-emerald-700',
        }[color],
      )}
    >
      {children}
    </span>
  )
}