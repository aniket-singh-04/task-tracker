import User from '../models/userModel.js'
import { createToken } from '../utils/token.js'

const userResponse = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
})

const sendAuthResponse = (user, res, status = 200) => {
  res.status(status).json({
    token: createToken(user),
    user: userResponse(user),
  })
}

const sendValidationError = (error, res, fallbackMessage) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((item) => item.message)
    return res.status(400).json({ message: messages.join(', ') })
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: 'Email is already registered' })
  }

  return res.status(500).json({ message: fallbackMessage })
}

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' })
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() })

    if (existingUser) {
      return res.status(409).json({ message: 'Email is already registered' })
    }

    const user = await User.create({ name, email, password })
    sendAuthResponse(user, res, 201)
  } catch (error) {
    sendValidationError(error, res, 'Unable to register')
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password')

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    sendAuthResponse(user, res)
  } catch (_error) {
    res.status(500).json({ message: 'Unable to login' })
  }
}

export const getMe = (req, res) => {
  res.json(userResponse(req.user))
}

export const updateProfile = async (req, res) => {
  try {
    const { name, email, password, currentPassword } = req.body

    if (!currentPassword) {
      return res.status(400).json({ message: 'Current password is required' })
    }

    const user = await User.findById(req.user._id).select('+password')

    if (!user || !(await user.comparePassword(currentPassword))) {
      return res.status(401).json({ message: 'Current password is incorrect' })
    }

    if (email && email.toLowerCase().trim() !== user.email) {
      const existingUser = await User.findOne({ email: email.toLowerCase().trim() })

      if (existingUser) {
        return res.status(409).json({ message: 'Email is already registered' })
      }
    }

    if (name !== undefined) user.name = name
    if (email !== undefined) user.email = email
    if (password) user.password = password

    await user.save()
    sendAuthResponse(user, res)
  } catch (error) {
    sendValidationError(error, res, 'Unable to update profile')
  }
}
