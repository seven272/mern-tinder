import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    gender: {
      type: String,
      required: true,
      enum: ['male', 'female'], // enum в Mongoose — это способ определить поле, которое может принимать только ограниченное количество предопределённых значений
    },
    genderPreference: {
      type: String,
      required: true,
      enum: ['male', 'female', 'both'],
    },
    bio: { type: String, default: '' },
    image: { type: String, default: '' },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    dislikes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    matches: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  {
    timestamps: true,
  }
)

//pre это мидлвар или хук, который позволяет сделать что-то с данными прежде чем они будут сохранены в базу данных
//в данном случае мы проверяем на изменение пароль и если оно было, то хэшируем пароль
userSchema.pre('save', async function (next) {
  //ismodified - это свойство документа Mongoose, которое показывает, был ли изменен документ с момента его последнего сохранения в базу данных MongoDB. Оно возвращает true, если документ был изменен
  if (!this.isModified('password')) {
    return next()
  }

  this.password = await bcrypt.hash(this.password, 10)
  next()
})
//метод сравнения паролей на идентичность
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password)
}

const User = mongoose.model('User', userSchema)

export default User
