import TaskCard from './TaskCard'
import FilterBar from './FilterBar'
import EmptyState from './EmptyState'
import LoadingSkeleton from './LoadingSkeleton'

export default function TaskBoard({
  tasks,
  setTasks,
  loading,
  filters,
  setFilters,
  search,
  setSearch,
  onEdit,
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between px-1">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-600">Work queue</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">What needs attention</h2>
        </div>
        {!loading && <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">{tasks.length} visible</span>}
      </div>
      <FilterBar filters={filters} setFilters={setFilters} search={search} setSearch={setSearch} />

      {loading ? (
        <LoadingSkeleton />
      ) : tasks.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              setTasks={setTasks}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </div>
  )
}
