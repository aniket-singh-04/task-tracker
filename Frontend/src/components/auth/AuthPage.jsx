import { useState } from 'react'
import { FiCheckCircle, FiLoader, FiLogIn, FiUserPlus } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { authApi } from '../../api/authApi'

const initialForm = {
  name: '',
  email: '',
  password: '',
}

export default function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const isRegister = mode === 'register'

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const switchMode = () => {
    setMode((prev) => (prev === 'login' ? 'register' : 'login'))
    setForm(initialForm)
  }

  const submit = async (event) => {
    event.preventDefault()

    if (isRegister && form.name.trim().length < 2) {
      toast.error('Name is too short')
      return
    }

    if (!form.email.trim()) {
      toast.error('Email is required')
      return
    }

    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }

    try {
      setLoading(true)
      const payload = {
        email: form.email.trim(),
        password: form.password,
      }

      const data = isRegister
        ? await authApi.register({ ...payload, name: form.name.trim() })
        : await authApi.login(payload)

      onAuth(data.user)
      toast.success(isRegister ? 'Account created' : 'Welcome back')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/60">
        <div className="bg-linear-to-br from-slate-950 via-indigo-900 to-cyan-800 px-6 py-7 text-white">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-cyan-50">
            <FiCheckCircle className="text-cyan-300" />
            Private task workspace
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {isRegister ? 'Create your account' : 'Login to your tasks'}
          </h1>
          <p className="mt-2 text-sm leading-6 text-indigo-100">
            {isRegister
              ? 'Register with your name, Gmail or email, and password.'
              : 'Use your Gmail or email and password to continue.'}
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4 p-6">
          {isRegister && (
            <div className="space-y-2">
              <label className="field-label" htmlFor="auth-name">Name</label>
              <input
                id="auth-name"
                className="form-control"
                placeholder="Your name"
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
              />
            </div>
          )}

          <div className="space-y-2">
            <label className="field-label" htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              className="form-control"
              placeholder="you@gmail.com"
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="field-label" htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              className="form-control"
              placeholder="At least 6 characters"
              value={form.password}
              onChange={(event) => updateField('password', event.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? <FiLoader className="animate-spin" /> : isRegister ? <FiUserPlus /> : <FiLogIn />}
            {loading ? 'Please wait...' : isRegister ? 'Register' : 'Login'}
          </button>

          <button
            type="button"
            onClick={switchMode}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            {isRegister ? 'Already have an account? Login' : 'New here? Register'}
          </button>
        </form>
      </div>
    </div>
  )
}
