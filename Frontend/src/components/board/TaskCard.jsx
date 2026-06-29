import { FiCalendar, FiEdit2, FiFlag, FiTrash2 } from 'react-icons/fi'
import { taskApi } from '../../api/taskApi'
import { formatDate } from '../../utils/formatDate'
import toast from 'react-hot-toast'
import Badge from '../common/Badge'

export default function TaskCard({ task, setTasks, onEdit }) {
  const deleteTask = async () => {
    try {
      await taskApi.deleteTask(task._id)
      setTasks((prev) => prev.filter((t) => t._id !== task._id))
      toast.success('Task deleted')
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <article className="group min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/50 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/60">
      <div className={`h-1 ${task.priority === 'high' ? 'bg-rose-500' : task.priority === 'medium' ? 'bg-amber-400' : 'bg-emerald-500'}`} />
      <div className="p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge color={task.priority}><FiFlag /> {task.priority} priority</Badge>
              <Badge color={task.status}>{task.status === 'todo' ? 'Ready next' : task.status === 'in-progress' ? 'In motion' : 'Completed'}</Badge>
            </div>
            <h3 className="word-break-words text-base font-semibold tracking-tight text-slate-900">{task.title}</h3>
          </div>
          <div className="flex shrink-0 items-center gap-1 self-end sm:self-start">
            <button type="button" onClick={() => onEdit(task)} className="icon-button text-indigo-600 hover:bg-indigo-50" aria-label={`Edit ${task.title}`} title="Edit task">
              <FiEdit2 />
            </button>
            <button type="button" onClick={deleteTask} className="icon-button text-rose-600 hover:bg-rose-50" aria-label={`Delete ${task.title}`} title="Delete task">
              <FiTrash2 />
            </button>
          </div>
        </div>

        {task.description && <p className="mt-3 word-break-words text-sm leading-6 text-slate-600">{task.description}</p>}

        <div className="mt-4 flex min-w-0 items-center gap-2 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
          <FiCalendar className="shrink-0 text-cyan-700" />
          <span className="min-w-0 wrap-break-word">{task.dueDate ? `Due ${formatDate(task.dueDate)}` : 'No deadline set'}</span>
        </div>
      </div>
    </article>
  )
}
