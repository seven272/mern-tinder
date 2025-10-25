import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axiosInstance from '../../utils/axios'
import toast from 'react-hot-toast'
import { getSocket } from '../../socket/socket.client'

const fetchSendMessage = createAsyncThunk(
  'message/fetchSendMessage',
  async ({ receiverId, content }, thunkAPI) => {
    const { dispatch, getState } = thunkAPI

    const currentState = getState().message
    const userId = getState().auth.authUser._id
    try {
      dispatch(
        setMessage({
          _id: Date.now(),
          sender: userId,
          content,
        })
      )
      const res = await axiosInstance.post('/messages/send', {
        receiverId,
        content,
      })
      console.log('message sent', res.data)

      return res.data
    } catch (error) {
      console.log('ошибка при отправке сообщений redux ', error)
      toast.error(error.res.data.message || 'Что-то пошло не так...')
    }
  }
)

const fetchGetMessages = createAsyncThunk(
  'message/fetchGetMessages',
  async (userId) => {
    try {
      const res = await axiosInstance.get(
        `/messages/conversation/${userId}`
      )

      return res.data
    } catch (error) {
      console.log(
        'ошибка при загрузке  сообщений пользователя redux ',
        error
      )
      toast.error(error.res.data.message || 'Что-то пошло не так...')
    }
  }
)

// Начальное значение
const initialState = {
  messages: [],
  loading: true,
}

const messageSlice = createSlice({
  name: 'message',
  initialState,
  // Редьюсеры в слайсах меняют состояние и ничего не возвращают
  reducers: {
    setMessage: (state, action) => {
      console.log('setMessage action paylod: ' + action.payload)
      state.messages = [...state.messages, action.payload]
    },
  },
  extraReducers: (builder) => {
    builder
      //send message
      .addCase(fetchSendMessage.pending, (state, action) => {
        state.loading = true
      })
      .addCase(fetchSendMessage.fulfilled, (state, action) => {
        state.loading = false
        // state.matches = action.payload.matches
      })
      .addCase(fetchSendMessage.rejected, (state) => {
        state.loading = false
        state.messages = []
      })
      //get messages
      .addCase(fetchGetMessages.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchGetMessages.fulfilled, (state, action) => {
        state.loading = false
        state.messages = action.payload.messages
      })
      .addCase(fetchGetMessages.rejected, (state) => {
        state.loading = false
        state.messages = []
      })
  },
})

// Слайс генерирует действия, которые экспортируются отдельно
// Действия генерируются автоматически из имен ключей редьюсеров
export const { setMessage } = messageSlice.actions

const subscribeToMessages = async (dispatch, getState) => {
  try {
    const socket = getSocket()
    socket.on('newMessage', ({ message }) => {
      console.log(message)
      dispatch(setMessage(message))
    })
  } catch (error) {
    console.log('error: ' + error)
  }
}

const unsubscribeFromMessages = () => {
  try {
    const socket = getSocket()
    socket.off('newMessage')
  } catch (error) {
    console.error(error)
  }
}
export {
  fetchSendMessage,
  fetchGetMessages,
  subscribeToMessages,
  unsubscribeFromMessages,
}
// По умолчанию экспортируется редьюсер, сгенерированный слайсом
export default messageSlice.reducer
