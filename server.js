const express = require('express')
const cors = require('cors')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const app = express()
const PORT = 3000
const JWT_SECRET = 'your-secret-key'

// Middleware
app.use(cors())
app.use(express.json())

// In-memory storage (replace with database in production)
let users = []
let reservations = []

// Routes
app.post('/register', async (req, res) => {
  try {
    const { firstName, lastName, phoneNumber, dateOfBirth, email, password, emergencyContactName, emergencyContactPhone } = req.body

    // Check if user already exists
    const existingUser = users.find(user => user.email === email)
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const user = {
      id: Date.now().toString(),
      firstName,
      lastName,
      phoneNumber,
      dateOfBirth,
      email,
      password: hashedPassword,
      emergencyContactName,
      emergencyContactPhone,
      createdAt: new Date()
    }

    users.push(user)

    // Generate JWT token
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '24h' })

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.phoneNumber
      },
      token
    })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // Find user
    const user = users.find(u => u.email === email)
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' })
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return res.status(400).json({ error: 'Invalid credentials' })
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '24h' })

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.phoneNumber
      },
      token
    })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/reservations', (req, res) => {
  try {
    const { userId, facility, date, timeSlot } = req.body

    const reservation = {
      id: Date.now().toString(),
      userId,
      facility,
      date,
      timeSlot,
      status: 'confirmed',
      createdAt: new Date()
    }

    reservations.push(reservation)

    res.status(201).json({
      message: 'Reservation created successfully',
      reservation
    })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/reservations/:userId', (req, res) => {
  try {
    const { userId } = req.params
    const userReservations = reservations.filter(r => r.userId === userId)
    res.json(userReservations)
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/facilities', (req, res) => {
  const facilities = [
    { id: 1, name: 'Basketball Court', type: 'basketball', available: true },
    { id: 2, name: 'Tennis Court', type: 'tennis', available: true },
    { id: 3, name: 'Gym Equipment', type: 'gym', available: true },
    { id: 4, name: 'Indoor Pool', type: 'pool', available: true }
  ]
  res.json(facilities)
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
}) 