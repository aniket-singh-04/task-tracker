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
}) {
  return (
    <div className="space-y-4">
      <FilterBar filters={filters} setFilters={setFilters} />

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
            />
          ))}
        </div>
      )}
    </div>
  )
}