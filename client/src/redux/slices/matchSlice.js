import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axiosInstance from '../../utils/axios'
import toast from 'react-hot-toast'
import { getSocket } from '../../socket/socket.client'

const fetchGetMyMatches = createAsyncThunk(
  'match/fetchGetMyMatches',
  async () => {
    try {
      const res = await axiosInstance.get('/matches')

      return res.data
    } catch (error) {
      console.log('ошибка при загрузке совпадений redux ', error)
      toast.error(error.res.data.message || 'Что-то пошло не так...')
    }
  }
)

const fetchGetUserProfiles = createAsyncThunk(
  'match/fetchGetUserProfiles',
  async () => {
    try {
      const res = await axiosInstance.get('/matches/user-profiles')

      return res.data
    } catch (error) {
      console.log(
        'ошибка при загрузке профиля пользователя redux ',
        error
      )
      toast.error(error.res.data.message || 'Что-то пошло не так...')
    }
  }
)

const fetchSwipeLeft = createAsyncThunk(
  'match/fetchSwipeLeft',
  async (user) => {
    try {
      const res = await axiosInstance.post(
        '/matches/swipe-left/' + user._id
      )
      console.log(res.data)
      return res.data
    } catch (error) {
      console.log('ошибка при свайпе влево redux ', error)
      toast.error(
        error.res.data.message ||
          'Что-то пошло не так при свайпе влево'
      )
    }
  }
)

const fetchSwipeRight = createAsyncThunk(
  'match/fetchSwipeRight',
  async (user) => {
    try {
      const res = await axiosInstance.post(
        '/matches/swipe-right/' + user._id
      )
      return res.data
    } catch (error) {
      console.log('ошибка при свайпе вправо redux ', error)
      toast.error(
        error.res.data.message ||
          'Что-то пошло не так при свайпе вправо'
      )
    }
  }
)

// Начальное значение
const initialState = {
  matches: [],
  isLoadingMyMatches: false,
  isLoadingUserProfiles: false,
  userProfiles: [],
  swipeFeedback: null,
}

const matchSlice = createSlice({
  name: 'match',
  initialState,
  // Редьюсеры в слайсах меняют состояние и ничего не возвращают
  reducers: {
    setMatch: (state, action) => {
      console.log('setMatch action paylod: ' + action.payload)
      state.matches = [...state.matches, action.payload]
    },
  },
  extraReducers: (builder) => {
    //get matches
    builder
      .addCase(fetchGetMyMatches.pending, (state) => {
        state.isLoadingMyMatches = true
      })
      .addCase(fetchGetMyMatches.fulfilled, (state, action) => {
        state.isLoadingMyMatches = false
        state.matches = action.payload.matches
      })
      .addCase(fetchGetMyMatches.rejected, (state) => {
        state.isLoadingMyMatches = false
        state.matches = []
      })
      //get profiles
      .addCase(fetchGetUserProfiles.pending, (state) => {
        state.isLoadingUserProfiles = true
      })
      .addCase(fetchGetUserProfiles.fulfilled, (state, action) => {
        state.isLoadingUserProfiles = false
        state.userProfiles = action.payload.users
      })
      .addCase(fetchGetUserProfiles.rejected, (state) => {
        state.isLoadingUserProfiles = false
        state.userProfiles = []
      })
      //swipe left
      .addCase(fetchSwipeLeft.pending, () => {})
      .addCase(fetchSwipeLeft.fulfilled, (state) => {
        state.swipeFeedback = 'passed'
      })
      .addCase(fetchSwipeLeft.rejected, (state) => {
        setTimeout(() => {
          state.swipeFeedback = null
        }, 1500)
      })
      //swipe right
      .addCase(fetchSwipeRight.pending, () => {})
      .addCase(fetchSwipeRight.fulfilled, (state) => {
        state.swipeFeedback = 'liked'
      })
      .addCase(fetchSwipeRight.rejected, (state) => {
        setTimeout(() => {
          state.swipeFeedback = null
        }, 1500)
      })
  },
})

// Слайс генерирует действия, которые экспортируются отдельно
// Действия генерируются автоматически из имен ключей редьюсеров
export const { setMatch } = matchSlice.actions

const subscribeToNewMatches = async (dispatch, getState) => {
  try {
    const socket = getSocket()

    socket.on('newMatch', (newMatch) => {
      console.log(newMatch)
      dispatch(setMatch(newMatch))
      console.log(newMatch)
      toast.success('You got a new match!')
    })
  } catch (error) {
    console.log('error: ' + error)
  }
}

const unsubscribeFromNewMatches = () => {
  try {
    const socket = getSocket()
    socket.off('newMatch')
  } catch (error) {
    console.error(error)
  }
}
export {
  fetchGetMyMatches,
  fetchGetUserProfiles,
  fetchSwipeLeft,
  fetchSwipeRight,
  subscribeToNewMatches,
  unsubscribeFromNewMatches,
}
// По умолчанию экспортируется редьюсер, сгенерированный слайсом
export default matchSlice.reducer
