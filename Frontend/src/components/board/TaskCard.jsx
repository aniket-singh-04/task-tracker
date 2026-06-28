import { FiTrash2 } from 'react-icons/fi'
import { taskApi } from '../../api/taskApi'
import { formatDate } from '../../utils/formatDate'
import toast from 'react-hot-toast'

export default function TaskCard({ task, setTasks }) {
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
    <div className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between">
        <h3 className="font-semibold text-slate-900">{task.title}</h3>

        <button onClick={deleteTask}>
          <FiTrash2 className="text-red-500" />
        </button>
      </div>

      <p className="text-sm text-slate-600 mt-1">
        {task.description}
      </p>

      <div className="flex justify-between items-center mt-4 text-sm text-slate-500">
        <span>Due: {formatDate(task.dueDate)}</span>

        <span
          className={`
            px-2 py-1 rounded-full text-xs font-semibold
            ${
              task.status === 'done'
                ? 'bg-green-100 text-green-700'
                : task.status === 'in-progress'
                ? 'bg-blue-100 text-blue-700'
                : 'bg-slate-100 text-slate-600'
            }
          `}
        >
          {task.status}
        </span>
      </div>
    </div>
  )
}