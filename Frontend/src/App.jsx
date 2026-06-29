import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import PageContainer from './components/layout/PageContainer'
import Header from './components/layout/Header'
import StatsCards from './components/layout/StatsCards'
import { useTasks } from './hooks/useTasks'
import TaskBoard from './components/board/TaskBoard'
import TaskForm from './components/form/TaskForm'
import { useDebounce } from './hooks/useDebounce'
import AuthPage from './components/auth/AuthPage'
import ProfilePage from './components/profile/ProfilePage'
import { authApi } from './api/authApi'
import { authStorage } from './api/apiClient'

function App() {
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    sort: 'newest',
  })
  const [search, setSearch] = useState('')
  const [editingTask, setEditingTask] = useState(null)
  const [user, setUser] = useState(null)
  const [view, setView] = useState('tasks')
  const [checkingAuth, setCheckingAuth] = useState(Boolean(authStorage.getToken()))
  const debouncedSearch = useDebounce(search, 350)

  useEffect(() => {
    let ignore = false

    async function verifySession() {
      if (!authStorage.getToken()) return

      try {
        const data = await authApi.getMe()
        if (!ignore) setUser(data)
      } catch {
        authApi.logout()
      } finally {
        if (!ignore) setCheckingAuth(false)
      }
    }

    verifySession()
    return () => {
      ignore = true
    }
  }, [])

  const queryFilters = useMemo(
    () => ({ ...filters, search: debouncedSearch }),
    [filters, debouncedSearch],
  )

  const { tasks, setTasks, loading } = useTasks(queryFilters, Boolean(user))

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

  const logout = () => {
    authApi.logout()
    setUser(null)
    setTasks([])
    setEditingTask(null)
    setSearch('')
    setView('tasks')
    toast.success('Logged out')
  }

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 text-sm font-medium text-slate-600">
        Checking your session...
      </div>
    )
  }

  if (!user) {
    return <AuthPage onAuth={setUser} />
  }

  return (
    <PageContainer>
      <Header user={user} onLogout={logout} onProfile={() => setView('profile')} />

      {view === 'profile' ? (
        <ProfilePage
          user={user}
          onBack={() => setView('tasks')}
          onProfileUpdate={(updatedUser) => setUser(updatedUser)}
        />
      ) : (
        <>
          <StatsCards stats={stats} />

          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[370px_minmax(0,1fr)]">
            <aside className="w-full lg:sticky lg:top-6">
              <TaskForm
                key={editingTask?._id || 'new-task'}
                editingTask={editingTask}
                onCancel={() => setEditingTask(null)}
                setTasks={setTasks}
              />
            </aside>

            <main className="min-w-0 w-full">
              <TaskBoard
                tasks={tasks}
                setTasks={setTasks}
                loading={loading}
                filters={filters}
                setFilters={setFilters}
                search={search}
                setSearch={setSearch}
                onEdit={(task) => {
                  setEditingTask(task)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              />
            </main>
          </div>
        </>
      )}
    </PageContainer>
  )
}

export default App
