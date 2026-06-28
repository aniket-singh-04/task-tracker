const API_URL = import.meta.env.VITE_API_URL || 'https://task-tracker-a86i.onrender.com'

async function handleResponse(res) {
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Something went wrong')
  return data
}

export const taskApi = {
  getTasks: async (query) => {
    const res = await fetch(`${API_URL}/tasks?${query}`)
    return handleResponse(res)
  },

  createTask: async (payload) => {
    const res = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    return handleResponse(res)
  },

  updateTask: async (id, payload) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    return handleResponse(res)
  },

  deleteTask: async (id) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'DELETE' ,
    })
    return handleResponse(res)
  },
}