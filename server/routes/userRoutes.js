import express from 'express'
import checkAuth from '../middleware/checkAuth.js'
import upload from '../middleware/upload.js'
import {
  updateProfile,
  updateImageProfile,
} from '../controllers/userController.js'

const router = express.Router()

router.post(
  '/upload/profile',
  upload.single('profile'),
  updateImageProfile
)

router.put('/update', checkAuth, updateProfile)

export default router
