import { useState } from 'react'
import { FiPlus } from 'react-icons/fi'
import { taskApi } from '../../api/taskApi'
import { PRIORITIES } from '../../constants/priorities'
import { STATUS } from '../../constants/status'
import ListBoxField from './ListBoxField'
import toast from 'react-hot-toast'

export default function TaskForm({ setTasks }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'todo',
    dueDate: '',
  })

  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()

    if (form.title.trim().length < 3) {
      toast.error('Title too short')
      return
    }

    try {
      setLoading(true)

      const data = await taskApi.createTask({
        ...form,
        title: form.title.trim(),
      })

      setTasks((prev) => [data, ...prev])

      setForm({
        title: '',
        description: '',
        priority: 'medium',
        status: 'todo',
        dueDate: '',
      })

      toast.success('Task created')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={submit}
      className="bg-white p-5 rounded-2xl border shadow-sm space-y-4 sticky top-6"
    >
      <h2 className="text-lg font-bold text-slate-900">New Task</h2>

      <input
        className="w-full border rounded-xl px-3 py-2"
        placeholder="Task title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <textarea
        className="w-full border rounded-xl px-3 py-2"
        rows="4"
        placeholder="Description"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <div className="grid grid-cols-2 gap-3">
        <ListBoxField
          label="Priority"
          value={form.priority}
          onChange={(v) => setForm({ ...form, priority: v })}
          options={PRIORITIES}
        />

        <ListBoxField
          label="Status"
          value={form.status}
          onChange={(v) => setForm({ ...form, status: v })}
          options={STATUS}
        />
      </div>

      <input
        type="date"
        className="w-full border rounded-xl px-3 py-2"
        value={form.dueDate}
        onChange={(e) =>
          setForm({ ...form, dueDate: e.target.value })
        }
      />

      <button
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2 flex items-center justify-center gap-2"
      >
        <FiPlus />
        {loading ? 'Creating...' : 'Add Task'}
      </button>
    </form>
  )
}