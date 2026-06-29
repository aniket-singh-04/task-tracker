import taskRoutes from './routes/taskRoutes.js'
import authRoutes from './routes/authRoutes.js'
import { connectDB } from './config/db.js'
import express from 'express'
import dotenv from 'dotenv'
import dns from "node:dns";
import cors from 'cors'

dns.setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config()

const app = express()
const port = process.env.PORT || 5000
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173'

app.use(cors({ origin: clientUrl }))
app.use(express.json())

app.get('/', (_req, res) => {
  res.json({ message: 'Task Tracker API is running' })
})

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`)
    })
  })
  .catch((error) => {
    console.error(`Database connection failed: ${error.message}`)
    process.exit(1)
  })
