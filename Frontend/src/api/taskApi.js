import { API_URL, authHeaders, handleResponse } from './apiClient'

export const taskApi = {
  getTasks: async (query) => {
    const res = await fetch(`${API_URL}/tasks?${query}`, {
      headers: authHeaders(),
    })
    return handleResponse(res)
  },

  createTask: async (payload) => {
    const res = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(payload),
    })
    return handleResponse(res)
  },

  updateTask: async (id, payload) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(payload),
    })
    return handleResponse(res)
  },

  deleteTask: async (id) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    })
    return handleResponse(res)
  },
}
