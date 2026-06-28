import { FiCheckCircle } from 'react-icons/fi'

export default function Header() {
  return (
    <header className="mb-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#172554] via-[#312e81] to-[#155e75] px-6 py-7 text-white shadow-xl shadow-indigo-950/15 sm:px-9 sm:py-9">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-indigo-50 backdrop-blur">
            <FiCheckCircle className="text-cyan-300" />
            Focus workspace
          </div>
          <h1 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Turn today’s priorities into progress.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
            Organise the details, keep momentum visible, and finish with confidence.
          </p>
        </div>
        <div className="hidden rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-right backdrop-blur sm:block">
          <p className="text-xs text-indigo-200">Your command centre</p>
          <p className="mt-1 text-sm font-medium">Simple. Focused. Effective.</p>
        </div>
      </div>
    </header>
  )
}
