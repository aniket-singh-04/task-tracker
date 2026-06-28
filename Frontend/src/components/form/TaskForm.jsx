import { useState } from 'react'
import { FiEdit2, FiLoader, FiPlus } from 'react-icons/fi'
import { taskApi } from '../../api/taskApi'
import { PRIORITIES } from '../../constants/priorities'
import { STATUS } from '../../constants/status'
import ListBoxField from './ListBoxField'
import toast from 'react-hot-toast'

const blankTask = {
  title: '',
  description: '',
  priority: 'medium',
  status: 'todo',
  dueDate: '',
}

export default function TaskForm({ setTasks, editingTask, onCancel }) {
  const [form, setForm] = useState(() =>
    editingTask
      ? {
          title: editingTask.title,
          description: editingTask.description || '',
          priority: editingTask.priority,
          status: editingTask.status,
          dueDate: editingTask.dueDate?.slice(0, 10) || '',
        }
      : blankTask,
  )

  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()

    if (form.title.trim().length < 3) {
      toast.error('Title too short')
      return
    }

    try {
      setLoading(true)

      const payload = {
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        dueDate: form.dueDate || null,
      }

      if (editingTask) {
        const data = await taskApi.updateTask(editingTask._id, payload)
        setTasks((prev) => prev.map((task) => (task._id === data._id ? data : task)))
        toast.success('Task updated')
        onCancel()
      } else {
        const data = await taskApi.createTask(payload)
        setTasks((prev) => [data, ...prev])
        setForm(blankTask)
        toast.success('Task added')
      }
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={submit}
      className="sticky top-6 overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-lg shadow-slate-200/50"
    >
      <div className={`px-5 py-5 text-white ${editingTask ? 'bg-gradient-to-r from-amber-500 to-orange-500' : 'bg-gradient-to-r from-indigo-600 to-violet-600'}`}>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-lg">
            {editingTask ? <FiEdit2 /> : <FiPlus />}
          </span>
          <div>
            <p className="text-xs font-medium text-white/75">{editingTask ? 'Currently editing' : 'Capture an action'}</p>
            <h2 className="text-lg font-semibold tracking-tight">{editingTask ? 'Refine this task' : 'Add to your workflow'}</h2>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-5">
      <label className="field-label" htmlFor="task-title">Task name</label>

      <input
        id="task-title"
        className="form-control"
        placeholder="e.g. Review launch checklist"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <label className="field-label" htmlFor="task-description">Notes</label>
      <textarea
        id="task-description"
        className="form-control resize-none"
        rows="4"
        placeholder="Add context, decisions, or next steps"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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

      <label className="field-label" htmlFor="task-date">Target date</label>
      <input
        id="task-date"
        type="date"
        className="form-control"
        value={form.dueDate}
        onChange={(e) =>
          setForm({ ...form, dueDate: e.target.value })
        }
      />

      <div className="flex gap-2 pt-1">
        {editingTask && (
          <button type="button" onClick={onCancel} className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50">Cancel</button>
        )}
        <button
          disabled={loading}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60 ${editingTask ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-600 hover:bg-indigo-700'}`}
        >
          {loading ? <FiLoader className="animate-spin" /> : editingTask ? <FiEdit2 /> : <FiPlus />}
          {loading ? 'Saving…' : editingTask ? 'Save updates' : 'Create task'}
        </button>
      </div>
      </div>
    </form>
  )
}
