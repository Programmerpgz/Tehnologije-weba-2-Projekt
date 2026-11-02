// Šifrarnici (kategorije i instruktori) koji se dohvaćaju jednom i dijele među zaslonima.
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as lookupsService from '../services/lookupsService.js'
import { safePayload } from './safePayload.js'

export const fetchLookups = createAsyncThunk(
  'lookups/fetch',
  safePayload(async () => {
    const [categories, instructors] = await Promise.all([
      lookupsService.getCategories(),
      lookupsService.getInstructors(),
    ])
    return { categories, instructors }
  }),
  {
    // Keširanje: ako su podaci već dohvaćeni ili se dohvaćaju, novi zahtjev se ne šalje.
    condition: (_, { getState }) => {
      const { status } = getState().lookups
      return status === 'idle' || status === 'failed'
    },
  },
)

const lookupsSlice = createSlice({
  name: 'lookups',
  initialState: { categories: [], instructors: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLookups.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchLookups.fulfilled, (state, { payload }) => {
        state.status = 'succeeded'
        state.categories = payload.categories
        state.instructors = payload.instructors
      })
      .addCase(fetchLookups.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? { message: action.error.message }
      })
  },
})

export default lookupsSlice.reducer
