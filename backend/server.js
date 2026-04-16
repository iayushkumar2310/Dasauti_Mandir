import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './config/database.js'
import uploadRoutes from './routes/upload.js'

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Connect to Database
connectDB()

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'Temple API is running' })
})

// Routes
app.use('/api/upload', uploadRoutes)
// app.use('/api/photos', require('./routes/photos'))
// app.use('/api/chat', require('./routes/chat'))
// app.use('/api/payment', require('./routes/payment'))
// app.use('/api/social', require('./routes/social'))

// Error Handler Middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({
    success: false,
    error: process.env.NODE_ENV === 'production' ? 'Server error' : err.message
  })
})

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  })
})

const PORT = process.env.PORT || 5001

app.listen(PORT, () => {
  console.log(`Temple API Server running on port ${PORT}`)
})
