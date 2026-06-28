import mongoose from 'mongoose'
import Task from '../models/taskModel.js'

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id)

const sendValidationError = (error, res) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((item) => item.message)
    return res.status(400).json({ message: messages.join(', ') })
  }

  return res.status(500).json({ message: 'Server error' })
}

export const getTasks = async (req, res) => {
  try {
    const { status, priority, sort = 'newest', search = '' } = req.query
    const query = {}

    if (status && status !== 'all') query.status = status
    if (priority && priority !== 'all') query.priority = priority
    if (search.trim()) {
      query.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } },
      ]
    }

    const sortMap = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      dueSoon: { dueDate: 1, createdAt: -1 },
      priority: { priority: -1, createdAt: -1 },
    }

    const tasks = await Task.find(query).sort(sortMap[sort] || sortMap.newest)
    res.json(tasks)
  } catch (_error) {
    res.status(500).json({ message: 'Unable to fetch tasks' })
  }
}

export const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body)
    res.status(201).json(task)
  } catch (error) {
    sendValidationError(error, res)
  }
}

export const updateTask = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid task id' })
    }

    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    if (!task) return res.status(404).json({ message: 'Task not found' })
    res.json(task)
  } catch (error) {
    sendValidationError(error, res)
  }
}

export const deleteTask = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid task id' })
    }

    const task = await Task.findByIdAndDelete(req.params.id)
    if (!task) return res.status(404).json({ message: 'Task not found' })

    res.json({ message: 'Task deleted' })
  } catch (_error) {
    res.status(500).json({ message: 'Unable to delete task' })
  }
}
