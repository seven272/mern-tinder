import express from 'express'
import checkAuth from '../middleware/checkAuth.js'
import {
  getConversation,
  sendMessage,
} from '../controllers/messageController.js'

const router = express.Router()

//аналогично по результату как добавить в каждый роут отдельно
router.use(checkAuth)

router.post('/send', sendMessage)
router.get('/conversation/:userId', getConversation)

export default router
