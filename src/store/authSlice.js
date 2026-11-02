import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { isTokenExpired } from '../logic/token.js'
import * as authService from '../services/authService.js'
import { clearSession, loadSession } from '../services/session.js'
import { safePayload } from './safePayload.js'

// Prijava se čita iz preglednika pri pokretanju; istekli token se odmah odbacuje.
const createInitialState = () => {
  const session = loadSession()
  const isValid = Boolean(session?.token) && !isTokenExpired(session.token, Date.now())
  if (session && !isValid) clearSession()
  return {
    user: isValid ? session.user : null,
    token: isValid ? session.token : null,
    status: 'idle', // stanje prijave: idle, loading, succeeded, failed
  }
}

export const loginUser = createAsyncThunk('auth/login', safePayload(authService.login))

const authSlice = createSlice({
  name: 'auth',
  initialState: createInitialState(),
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      state.status = 'idle'
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        state.status = 'succeeded'
        state.user = payload.user
        state.token = payload.token
      })
      // Poruku pogreške prikazuje obrazac za prijavu (preko useForm), pa se ne sprema i u store.
      .addCase(loginUser.rejected, (state) => {
        state.status = 'failed'
      })
  },
})

export const { logout } = authSlice.actions
export const selectUser = (state) => state.auth.user
// Je li korisnik prijavljen, izvodi se iz tokena i ne sprema se posebno.
export const selectIsAuthenticated = (state) => Boolean(state.auth.token)

export default authSlice.reducer
