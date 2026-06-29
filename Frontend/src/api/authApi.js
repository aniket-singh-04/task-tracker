import { API_URL, authHeaders, authStorage, handleResponse } from './apiClient'

export const authApi = {
  register: async (payload) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await handleResponse(res)
    authStorage.setToken(data.token)
    return data
  },

  login: async (payload) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await handleResponse(res)
    authStorage.setToken(data.token)
    return data
  },

  getMe: async () => {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: authHeaders(),
    })
    return handleResponse(res)
  },

  updateProfile: async (payload) => {
    const res = await fetch(`${API_URL}/auth/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(payload),
    })
    const data = await handleResponse(res)
    authStorage.setToken(data.token)
    return data
  },

  logout: () => {
    authStorage.clearToken()
  },
}
