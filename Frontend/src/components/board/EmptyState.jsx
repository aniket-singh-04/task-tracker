import { FiInbox } from 'react-icons/fi'

export default function EmptyState() {
  return (
    <div className="bg-white border rounded-2xl p-10 text-center">
      <FiInbox className="mx-auto text-4xl text-slate-300" />
      <h3 className="mt-3 font-semibold">No tasks found</h3>
      <p className="text-slate-500 text-sm">
        Create your first task to get started
      </p>
    </div>
  )
}