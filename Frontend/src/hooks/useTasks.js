import { useEffect, useState, useMemo } from 'react'
import { taskApi } from '../api/taskApi'
import toast from 'react-hot-toast'

export function useTasks(filters, enabled = true) {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(enabled)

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
      if (!enabled) {
        setTasks([])
        setLoading(false)
        return
      }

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
  }, [query, enabled])

  return { tasks, setTasks, loading }
}
