import multer from 'multer'
import fs from 'fs'

// Настройка хранилища
// const storage = multer.diskStorage({
//   //определяю директорию куда сохраняются изображения
//   destination: (req, file, cb) => {
//     //проверяю существует ли папка в которую загружаются изображения, если нет, то создаю
//     if (!fs.existsSync('uploads')) {
//       fs.mkdirSync('uploads')
//     }
//     cb(null, 'uploads/')
//   },
//   //задаю уникальное имя для файла
//   filename: (req, file, cb) => {
//     cb(
//       null,
//       Date.now() +
//         '-' +
//         Math.round(Math.random() * 1e9) +
//         '-' +
//         file.originalname
//     )
//   },
// })

const storage = multer.diskStorage({
  //определяю директорию куда сохраняются изображения
  destination: (req, file, cb) => {
    //проверяю существует ли папка в которую загружаются изображения, если нет, то создаю
    if (!fs.existsSync('uploads')) {
      fs.mkdirSync('uploads')
    }
    if (file.fieldname === 'profile') {
      cb(null, 'uploads/profiles/')
    } else if (file.fieldname === 'picture') {
      cb(null, 'uploads/pictures/')
    } else {
      cb(null, 'uploads/')
    }
  },
  //задаю уникальное имя для файла
  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() +
        '-' +
        Math.round(Math.random() * 1e9) +
        '-' +
        file.originalname
    )
  },
})

// Настройка фильтра файлов
const fileFilter = (req, file, cb) => {
  // Принимать изображения и PDF
  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf',
  ]

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(
      new Error(
        'Invalid file type. Only JPEG, PNG, GIF, and PDF are allowed.'
      ),
      false
    )
  }
}

// Настройка Multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10МБ
    files: 5,
  },
})

export default upload