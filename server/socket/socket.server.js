import { Server } from 'socket.io'

let io

// new Map создает коллекцию ключ/значение, как и Object. Но основное отличие в том, что Map позволяет использовать ключи любого типа.
const connectedUsers = new Map()
// { userId: socketId }

export const initializeSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL,
      credentials: true,
    },
  })

  io.use((socket, next) => {
    const userId = socket.handshake.auth.userId
    if (!userId) return next(new Error('Invalid user ID'))

    socket.userId = userId
    next()
  })

  //слушаю подключения, первое рукопожатие
  io.on('connection', (socket) => {
    console.log(`User connected with socket id: ${socket.id}`)
    // set метод коллекции Map
    connectedUsers.set(socket.userId, socket.id)

    socket.on('disconnect', () => {
      console.log(`User disconnected with socket id: ${socket.id}`)
      connectedUsers.delete(socket.userId)
    })
  })
}

export const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!')
  }
  return io
}

export const getConnectedUsers = () => connectedUsers
