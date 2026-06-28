import { useEffect, useState, useMemo } from 'react'
import { taskApi } from '../api/taskApi'
import toast from 'react-hot-toast'

export function useTasks(filters) {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  const query = useMemo(() => {
    const params = new URLSearchParams()

    Object.entries(filters).forEach(([k, v]) => {
      if (v) params.set(k, v)
    })

    return params.toString()
  }, [filters])

  useEffect(() => {
    let ignore = false

    async function load() {
      try {
        setLoading(true)
        const data = await taskApi.getTasks(query)
        if (!ignore) setTasks(data)
      } catch (err) {
        toast.error(err.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()
    return () => {
      ignore = true
    }
  }, [query])

  return { tasks, setTasks, loading }
}