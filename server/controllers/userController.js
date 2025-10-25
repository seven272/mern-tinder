import User from '../models/User.js'

const updateImageProfile = async (req, res) => {
  res.json({
    message: 'Изображение профиля успешно загружено',
    url: `/uploads/profiles/${req.file.filename}`,
  })
}

const updateProfile = async (req, res) => {
  try {
    const  updatedData  = req.body

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      updatedData,
      { new: true }
    )

    res.status(200).json({
      success: true,
      user: updatedUser,
    })
  } catch (error) {
    console.log('Ошибка в updateProfile Controller: ', error)
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
    })
  }
}

export { updateProfile, updateImageProfile }
