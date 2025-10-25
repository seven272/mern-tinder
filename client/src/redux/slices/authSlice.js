import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axiosInstance from '../../utils/axios'
import toast from 'react-hot-toast'
import { initializeSocket, disconnectSocket } from '../../socket/socket.client'

const fetchSingup = createAsyncThunk(
  'auth/fetchSingup',
  async (singupData) => {
    try {
      const res = await axiosInstance.post('/auth/signup', singupData)
      toast.success('Account created successfully')
      return res.data
    } catch (error) {
      console.log('ошибка при регистрации redux ', error)
      toast.error(
        error.res.data.message || 'Что-то пошло не так...'
      )
    }
  }
)

const fetchLogin = createAsyncThunk(
  'auth/fetchLogin',
  async (loginData) => {
    try {
      const res = await axiosInstance.post('/auth/login', loginData)
      toast.success('Вы успешно авторизоввлись')
      return res.data
    } catch (error) {
      console.log('ошибка при авторизации redux ', error)
      toast.error(
        error.res.data.message || 'Something went wrong'
      )
    }
  }
)

const fetchLogout = createAsyncThunk('auth/fetchLogout', async () => {
  try {
    const res = await axiosInstance.post('/auth/logout')

    if (res.status === 200) {
      toast.success('Вы вышли из профиля')
    }
    return res.data
  } catch (error) {
    console.log('ошибка при авторизации redux ', error)
    toast.error(error.res.data.message || 'Что-то пошло не так...')
  }
})

const fetchCheckAuth = createAsyncThunk(
  'auth/fetchCheckAuth',
  async () => {
    try {
      const res = await axiosInstance.get('/auth/me')
      return res.data
    } catch (error) {
      console.log(
        'ошибка при получении даных о пользователе redux ',
        error
      )
      toast.error(
        error.res.data.message || 'Что-то пошло не так...'
      )
    }
  }
)
// Начальное значение
const initialState = {
  authUser: null,
  checkingAuth: true,
  loading: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  // Редьюсеры в слайсах меняют состояние и ничего не возвращают
  reducers: {
    setName: (state, action) => {
      state.authUser = action.payload
    },
  },
  extraReducers: (builder) => {
    //singup user
    builder
      .addCase(fetchSingup.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchSingup.fulfilled, (state, action) => {
        state.loading = false
        state.authUser = action.payload.user
        initializeSocket(action.payload.user._id)
      })
      .addCase(fetchSingup.rejected, (state) => {
        state.loading = false
      })
      //login
      .addCase(fetchLogin.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchLogin.fulfilled, (state, action) => {
        state.loading = false
        state.authUser = action.payload.user
        initializeSocket(action.payload.user._id)
      })
      .addCase(fetchLogin.rejected, (state) => {
        state.loading = false
      })
      //logout
      .addCase(fetchLogout.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchLogout.fulfilled, (state) => {
        state.loading = false
        state.authUser = null
        disconnectSocket()
      })
      .addCase(fetchLogout.rejected, (state) => {
        state.loading = false
      })
      //fetchCheckAuth
      .addCase(fetchCheckAuth.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchCheckAuth.fulfilled, (state, action) => {
        state.loading = false
        state.authUser = action.payload?.user
        initializeSocket(action.payload?.user._id)
        state.checkingAuth = false
      })
      .addCase(fetchCheckAuth.rejected, (state) => {
        state.authUser = null
        state.checkingAuth = false
        state.loading = false
      })
  },
})

// Слайс генерирует действия, которые экспортируются отдельно
// Действия генерируются автоматически из имен ключей редьюсеров
export const { setName } = authSlice.actions
export { fetchSingup, fetchLogin, fetchLogout, fetchCheckAuth }
// По умолчанию экспортируется редьюсер, сгенерированный слайсом
export default authSlice.reducer
