import express from 'express'
import {
  signup,
  login,
  logout,
  getMe
} from '../controllers/authController.js'
import checkAuth from '../middleware/checkAuth.js'

const router = express.Router()
router.post('/signup', signup)
router.post('/login', login)
router.post('/logout', logout)
router.get('/me', checkAuth, getMe )
export default router
