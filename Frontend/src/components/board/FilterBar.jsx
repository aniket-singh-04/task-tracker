import { FiFilter, FiSearch } from 'react-icons/fi'
import ListBoxField from '../form/ListBoxField'

const STATUS_FILTERS = [
  { value: 'all', label: 'Every status' },
  { value: 'todo', label: 'Ready next' },
  { value: 'in-progress', label: 'In motion' },
  { value: 'done', label: 'Completed' },
]

const PRIORITY_FILTERS = [
  { value: 'all', label: 'Every priority' },
  { value: 'low', label: 'Low priority' },
  { value: 'medium', label: 'Medium priority' },
  { value: 'high', label: 'High priority' },
]

const SORT_OPTIONS = [
  { value: 'newest', label: 'Recently added' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'dueSoon', label: 'Deadline first' },
  { value: 'priority', label: 'Priority order' },
]

export default function FilterBar({ filters, setFilters, search, setSearch }) {
  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm shadow-slate-200/40">
      <div className="relative">
        <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          placeholder="Search titles or descriptions"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search tasks"
        />
      </div>

      <div className="mt-3 flex items-center gap-1.5 px-1 text-xs font-medium text-slate-500">
          <FiFilter /> Filters
      </div>
      <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <ListBoxField
          label="Status"
          value={filters.status}
          onChange={(value) => updateFilter('status', value)}
          options={STATUS_FILTERS}
        />
        <ListBoxField
          label="Priority"
          value={filters.priority}
          onChange={(value) => updateFilter('priority', value)}
          options={PRIORITY_FILTERS}
        />
        <ListBoxField
          label="Order"
          value={filters.sort}
          onChange={(value) => updateFilter('sort', value)}
          options={SORT_OPTIONS}
        />
      </div>
    </div>
  )
}
