import User from '../models/userModel.js'
import { verifyToken } from '../utils/token.js'

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || ''
    const [scheme, token] = authHeader.split(' ')

    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({ message: 'Please login first' })
    }

    const decoded = verifyToken(token)
    const user = await User.findById(decoded.id)

    if (!user) {
      return res.status(401).json({ message: 'User not found' })
    }

    req.user = user
    next()
  } catch (_error) {
    res.status(401).json({ message: 'Session expired. Please login again' })
  }
}
