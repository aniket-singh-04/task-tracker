import { FiTrash2 } from 'react-icons/fi'
import { taskApi } from '../../api/taskApi'
import { formatDate } from '../../utils/formatDate'
import toast from 'react-hot-toast'

export default function Card({ task, setTasks }) {
  const deleteTask = async () => {
    try {
      await taskApi.deleteTask(task._id)
      setTasks((prev) => prev.filter((t) => t._id !== task._id))
      toast.success('Task deleted')
    } catch (err) {
      toast.error(err.message)
    }
  }

  const updateStatus = async (status) => {
    try {
      const updated = await taskApi.updateTask(task._id, {
        ...task,
        status,
      })

      setTasks((prev) =>
        prev.map((t) => (t._id === task._id ? updated : t)),
      )

      toast.success('Updated')
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <div className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-slate-900">
          {task.title}
        </h3>

        <button onClick={deleteTask}>
          <FiTrash2 className="text-red-500 hover:scale-110 transition" />
        </button>
      </div>

      {task.description && (
        <p className="text-sm text-slate-600 mt-1">
          {task.description}
        </p>
      )}

      <div className="flex justify-between items-center mt-4 text-sm text-slate-500">
        <span>📅 {formatDate(task.dueDate)}</span>

        <select
          value={task.status}
          onChange={(e) => updateStatus(e.target.value)}
          className="border rounded-lg px-2 py-1 text-xs"
        >
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
    </div>
  )
}