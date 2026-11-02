import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice.js'
import candidatesReducer from './candidatesSlice.js'
import lookupsReducer from './lookupsSlice.js'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    candidates: candidatesReducer,
    lookups: lookupsReducer,
  },
})