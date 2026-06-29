import { FiCheckCircle, FiLogOut, FiUser } from 'react-icons/fi'

export default function Header({ user, onLogout, onProfile }) {
  return (
    <header className="mb-8 overflow-hidden rounded-[28px] bg-linear-to-br from-[#172554] via-[#312e81] to-[#155e75] px-6 py-7 text-white shadow-xl shadow-indigo-950/15 sm:px-9 sm:py-9">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-indigo-50 backdrop-blur">
            <FiCheckCircle className="text-cyan-300" />
            Focus workspace
          </div>
          <h1 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Turn today's priorities into progress.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
            Organise the details, keep momentum visible, and finish with confidence.
          </p>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-left backdrop-blur sm:text-right">
          <p className="text-xs text-indigo-200">Signed in as</p>
          <p className="mt-1 max-w-48 truncate text-sm font-medium">{user?.name}</p>
          <div className="mt-3 flex flex-wrap gap-2 sm:justify-end">
            <button
              type="button"
              onClick={onProfile}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/10"
            >
              <FiUser />
              Profile
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/10"
            >
              <FiLogOut />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
