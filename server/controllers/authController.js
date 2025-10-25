import User from '../models/User.js'
import jwt from 'jsonwebtoken'
import cookieParser from 'cookie-parser'

const signToken = (id) => {
  // создаю jwt token
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  })
}

const signup = async (req, res) => {
  const { name, email, password, age, gender, genderPreference } =
    req.body
  try {
    if (
      !name ||
      !email ||
      !password ||
      !age ||
      !gender ||
      !genderPreference
    ) {
      return res.status(400).json({
        success: false,
        message: 'Все поля должны быть заполнены',
      })
    }

    if (age < 18) {
      return res.status(400).json({
        success: false,
        message: 'Вы должны быть старше 18 лет',
      })
    }

    if (password.length < 5) {
      return res.status(400).json({
        success: false,
        message: 'Длина пароля от 6 символов',
      })
    }

    const newUser = await User.create({
      name,
      email,
      password,
      age,
      gender,
      genderPreference,
    })

    const token = signToken(newUser._id)

    res.cookie('jwt-tinder', token, {
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 дней в милисекундах
      httpOnly: true, //  XSS attacks, исключает доступ к кукам через javaScript
      sameSite: 'strict', // CSRF attacks, запрос только с одного и того же сайта
      secure: process.env.NODE_ENV === 'production', //в процессе разработки устанавливаю development
    })
   
    res.status(201).json({
      success: true,
      user: newUser,
    })
  } catch (error) {
    console.log('Ошибка signup controller:', error)
    res
      .status(500)
      .json({ success: false, message: 'Ошибка сервера' })
  }
}

const login = async (req, res) => {
  const { email, password } = req.body
  try {
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Все поля должны быть заполнены',
      })
    }

    const user = await User.findOne({ email }).select('+password')
    //matchPassword(password) функция из модели которая сравнивает пароли на индентичность
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        success: false,
        message: 'Невалидный email или password',
      })
    }

    const token = signToken(user._id)

    res.cookie('jwt-tinder', token, {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
    })

    res.status(200).json({
      success: true,
      user,
    })
  } catch (error) {
    console.log('Ошибка login controller:', error)
    res
      .status(500)
      .json({ success: false, message: 'Ошибка сервера' })
  }
}

const logout = async (req, res) => {
  try {
    res.clearCookie('jwt-tinder')
    res.status(200).json({ success: true, message: 'Выход выполнен' })
  } catch (error) {
    console.log('Ошибка logout controller:', error)
    res
      .status(500)
      .json({ success: false, message: 'Ошибка сервера' })
  }
}

const getMe = async (req, res) => {
  try {
    res.json({
      success: true,
      user: req.user,
    })
  } catch (error) {
    console.log('Ошибка getMe controller:', error)
    res
      .status(500)
      .json({ success: false, message: 'Ошибка сервера' })
  }
}

export { signup, login, logout, getMe }
