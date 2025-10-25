import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axiosInstance from '../../utils/axios'
import toast from 'react-hot-toast'

const fetchUpdateProfile = createAsyncThunk(
  'user/fetchUpdateProfile',
  async (data) => {
    console.log(data)
    try {
      const res = await axiosInstance.put('/users/update', data)
      toast.success('Профиль успешно обновлен')
      return res.data
    } catch (error) {
      console.log('ошибка при обновлении профиля redux ', error)
      toast.error(
        error.res.data.message || 'Что-то пошло не так...'
      )
    }
  }
)

// Начальное значение
const initialState = {
  loading: false,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  // Редьюсеры в слайсах меняют состояние и ничего не возвращают
  reducers: {
    setName: (state, action) => {
      state.authUser = action.payload
    },
  },
  extraReducers: (builder) => {
    //update profile
    builder
      .addCase(fetchUpdateProfile.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchUpdateProfile.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(fetchUpdateProfile.rejected, (state) => {
        state.loading = false
      })
  },
})

// Слайс генерирует действия, которые экспортируются отдельно
// Действия генерируются автоматически из имен ключей редьюсеров
export const { setName } = userSlice.actions
export { fetchUpdateProfile }
// По умолчанию экспортируется редьюсер, сгенерированный слайсом
export default userSlice.reducer
