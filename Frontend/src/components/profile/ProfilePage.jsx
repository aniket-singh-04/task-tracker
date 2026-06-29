import { useState } from 'react'
import { FiArrowLeft, FiLoader, FiSave, FiShield } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { authApi } from '../../api/authApi'

export default function ProfilePage({ user, onBack, onProfileUpdate }) {
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    currentPassword: '',
    password: '',
  })
  const [loading, setLoading] = useState(false)

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const submit = async (event) => {
    event.preventDefault()

    if (form.name.trim().length < 2) {
      toast.error('Name is too short')
      return
    }

    if (!form.email.trim()) {
      toast.error('Email is required')
      return
    }

    if (!form.currentPassword) {
      toast.error('Enter your current password')
      return
    }

    if (form.password && form.password.length < 6) {
      toast.error('New password must be at least 6 characters')
      return
    }

    try {
      setLoading(true)
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        currentPassword: form.currentPassword,
      }

      if (form.password) payload.password = form.password

      const data = await authApi.updateProfile(payload)
      onProfileUpdate(data.user)
      setForm((prev) => ({ ...prev, currentPassword: '', password: '' }))
      toast.success('Profile updated')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl py-6">
      <button
        type="button"
        onClick={onBack}
        className="mb-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-50"
      >
        <FiArrowLeft />
        Back to tasks
      </button>

      <form
        onSubmit={submit}
        className="overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-xl shadow-slate-200/60"
      >
        <div className="bg-linear-to-br from-slate-950 via-indigo-900 to-cyan-800 px-6 py-7 text-white sm:px-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-cyan-50">
            <FiShield className="text-cyan-300" />
            Account security
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Profile settings</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100">
            Update your name, email, or password after confirming your current password.
          </p>
        </div>

        <div className="grid gap-5 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="field-label" htmlFor="profile-name">Name</label>
              <input
                id="profile-name"
                className="form-control"
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="field-label" htmlFor="profile-email">Email</label>
              <input
                id="profile-email"
                type="email"
                className="form-control"
                value={form.email}
                onChange={(event) => updateField('email', event.target.value)}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="field-label" htmlFor="profile-current-password">Current password</label>
                <input
                  id="profile-current-password"
                  type="password"
                  className="form-control bg-white"
                  placeholder="Required to save changes"
                  value={form.currentPassword}
                  onChange={(event) => updateField('currentPassword', event.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="field-label" htmlFor="profile-new-password">New password</label>
                <input
                  id="profile-new-password"
                  type="password"
                  className="form-control bg-white"
                  placeholder="Leave blank to keep current"
                  value={form.password}
                  onChange={(event) => updateField('password', event.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onBack}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? <FiLoader className="animate-spin" /> : <FiSave />}
              {loading ? 'Saving...' : 'Save profile'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
