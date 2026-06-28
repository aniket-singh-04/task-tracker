import { useMemo, useState } from 'react'
import PageContainer from './components/layout/PageContainer'
import Header from './components/layout/Header'
import StatsCards from './components/layout/StatsCards'
import { useTasks } from './hooks/useTasks'
import TaskBoard from './components/board/TaskBoard'
import TaskForm from './components/form/TaskForm'

function App() {
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: '',
    sort: 'newest',
  })

  const { tasks, setTasks, loading } = useTasks(filters)

  const stats = useMemo(() => {
    return tasks.reduce(
      (acc, t) => {
        acc.total++
        acc[t.status]++
        return acc
      },
      { total: 0, todo: 0, 'in-progress': 0, done: 0 },
    )
  }, [tasks])

  return (
    <PageContainer>
      <Header />

      <StatsCards stats={stats} />

      <div className="grid lg:grid-cols-[380px_1fr] gap-6">
        <TaskForm setTasks={setTasks} />
        <TaskBoard
          tasks={tasks}
          setTasks={setTasks}
          loading={loading}
          filters={filters}
          setFilters={setFilters}
        />
      </div>
    </PageContainer>
  )
}

export default App