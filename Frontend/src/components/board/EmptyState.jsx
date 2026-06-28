import { FiCheckCircle } from 'react-icons/fi'

export default function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/50 p-12 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl text-indigo-500 shadow-sm">
        <FiCheckCircle />
      </div>
      <h3 className="mt-4 font-semibold tracking-tight text-slate-900">A clear view—for now</h3>
      <p className="mt-1 text-sm text-slate-500">
        Adjust the filters or add a task to start building momentum.
      </p>
    </div>
  )
}
