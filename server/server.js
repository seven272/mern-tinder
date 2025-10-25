import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { createServer } from 'http' // для настройки socket
import path from "path";

import { connectDB } from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'
import matchRoutes from './routes/matchRoutes.js'
import messageRoutes from './routes/messageRoutes.js'

import { initializeSocket } from './socket/socket.server.js' // для настройки socket

const app = express()
const httpServer = createServer(app) // для настройки socket
dotenv.config()
const PORT = process.env.PORT || 5000



initializeSocket(httpServer);

//Middleware
//для того, чтобы приложение понимало данные в формате json, передаваемые в req.body
app.use(express.json())
app.use(cookieParser())
// чтобы парсить вложенные данные(например обьекты) передаваемые в req.body
app.use(express.urlencoded({ extended: true }))
//разрешаю запросы к серверу с других ip адресов CORS POLICY, со всех источников по умолчанию cors(*)
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
)

//подключаю группу роутов
app.use('/uploads', express.static('uploads'))
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/matches', matchRoutes)
app.use('/api/messages', messageRoutes)

const start = async () => {
  try {
    await connectDB()
    // до подключения socket было app, после стало httpServer
    httpServer.listen(PORT, () => {
      console.log(`Сервер успешно запущен на порту ${PORT}`)
    })
  } catch (error) {
    console.log(`Ошибка при подкючении с серверу ` + error)
  }
}

start()
