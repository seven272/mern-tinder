import { configureStore } from '@reduxjs/toolkit'
import userSlice from './slices/userSlice'
import authSlice from './slices/authSlice'
import matchSlice from './slices/matchSlice'
import messageSlice from './slices/messageSlice'

const store = configureStore({
  reducer: {
    user: userSlice,
    auth: authSlice,
    match: matchSlice,
    message: messageSlice
  },
})

export default store
