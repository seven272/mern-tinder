import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const checkAuth = async (req, res, next) => {
 
  try {
    const token = req.cookies['jwt-tinder']

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Не получилось авторизоваться - токен не найден',
      })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: 'Не получилось авторизоваться - токен не валиден',
      })
    }

    const currentUser = await User.findById(decoded.id)

    req.user = currentUser

    next()
  } catch (error) {
    console.log('Ошибка в checkAuth middleware: ', error)
    //instanceof проверяет свойство наследования, уточняет, создан ли объект с использованием конкретного прототипа или класса.
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        success: false,
        message: 'Не получилось авторизоваться - токен не валиден',
      })
    } else {
      return res.status(500).json({
        success: false,
        message: 'Ошибка сервера',
      })
    }
  }
}

export default checkAuth
