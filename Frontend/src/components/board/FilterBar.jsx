import { FiSearch } from 'react-icons/fi'

export default function FilterBar({ filters, setFilters }) {
  return (
    <div className="bg-white border rounded-2xl p-3 flex flex-col md:flex-row gap-3">
      <div className="flex items-center gap-2 w-full">
        <FiSearch className="text-slate-400" />
        <input
          className="w-full outline-none"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={(e) =>
            setFilters({ ...filters, search: e.target.value })
          }
        />
      </div>

      <select
        className="border rounded-xl px-3 py-2"
        value={filters.sort}
        onChange={(e) =>
          setFilters({ ...filters, sort: e.target.value })
        }
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="priority">Priority</option>
      </select>
    </div>
  )
}