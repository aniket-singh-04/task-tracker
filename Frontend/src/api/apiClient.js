const API_URL = import.meta.env.VITE_API_URL || 'https://task-tracker-a86i.onrender.com/api'
const TOKEN_KEY = 'task-tracker-token'

export const authStorage = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  setToken: (token) => localStorage.setItem(TOKEN_KEY, token),
  clearToken: () => localStorage.removeItem(TOKEN_KEY),
}

export async function handleResponse(res) {
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Something went wrong')
  return data
}

export function authHeaders() {
  const token = authStorage.getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export { API_URL }
