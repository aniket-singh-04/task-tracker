import { useState } from 'react'

const empty = {
  title: '',
  description: '',
  priority: 'medium',
  status: 'todo',
  dueDate: '',
}

export function useTaskForm() {
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)

  const reset = () => {
    setForm(empty)
    setEditingId(null)
  }

  return {
    form,
    setForm,
    editingId,
    setEditingId,
    reset,
  }
}