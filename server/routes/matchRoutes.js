import express from 'express'
import checkAuth from '../middleware/checkAuth.js'
import {
  getMatches,
  getUserProfiles,
  swipeLeft,
  swipeRight,
} from '../controllers/matchController.js'

const router = express.Router()

router.post('/swipe-right/:likedUserId', checkAuth, swipeRight)
router.post('/swipe-left/:dislikedUserId', checkAuth, swipeLeft)

router.get('/', checkAuth, getMatches)
router.get('/user-profiles', checkAuth, getUserProfiles)

export default router
