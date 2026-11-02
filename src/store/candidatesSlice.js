// Kandidati: popis se dohvaća jednom i čuva u storeu (keš).
// Svaka izmjena (dodavanje, uređivanje, brisanje) poništava keš oznakom isStale,
// pa sljedeći dolazak na zaslon ponovno dohvaća svježe podatke s poslužitelja.
import { createAsyncThunk, createSlice, isAnyOf } from '@reduxjs/toolkit'
import * as candidatesService from '../services/candidatesService.js'
import { safePayload } from './safePayload.js'

export const fetchCandidates = createAsyncThunk('candidates/fetch', safePayload(candidatesService.getAll), {
  condition: (_, { getState }) => {
    const { status, isStale } = getState().candidates
    if (status === 'loading') return false
    return status !== 'succeeded' || isStale
  },
})

export const createCandidate = createAsyncThunk('candidates/create', safePayload(candidatesService.create))

export const updateCandidate = createAsyncThunk(
  'candidates/update',
  safePayload(({ id, data }) => candidatesService.replace(id, data)),
)

export const deleteCandidate = createAsyncThunk(
  'candidates/delete',
  safePayload(async (id) => {
    await candidatesService.remove(id)
    return id
  }),
)

const mutations = [createCandidate, updateCandidate, deleteCandidate]

const candidatesSlice = createSlice({
  name: 'candidates',
  initialState: {
    items: [],
    status: 'idle', // stanje dohvata popisa
    error: null,
    isStale: false, // true = keš je poništen izmjenom i treba ga ponovno dohvatiti
    saveStatus: 'idle', // stanje zadnje izmjene: idle, saving, succeeded, failed
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCandidates.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchCandidates.fulfilled, (state, { payload }) => {
        state.status = 'succeeded'
        state.items = payload
        state.isStale = false
      })
      .addCase(fetchCandidates.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? { message: action.error.message }
      })
      // Zapis se odmah zamijeni/ukloni kako zaslon ne bi treperio, a isStale ipak traži svježi dohvat.
      .addCase(createCandidate.fulfilled, (state) => {
        state.isStale = true
      })
      .addCase(updateCandidate.fulfilled, (state, { payload }) => {
        state.items = state.items.map((item) => (item.id === payload.id ? payload : item))
        state.isStale = true
      })
      .addCase(deleteCandidate.fulfilled, (state, { payload }) => {
        state.items = state.items.filter((item) => item.id !== payload)
        state.isStale = true
      })
      .addMatcher(isAnyOf(...mutations.map((thunk) => thunk.pending)), (state) => {
        state.saveStatus = 'saving'
      })
      .addMatcher(isAnyOf(...mutations.map((thunk) => thunk.fulfilled)), (state) => {
        state.saveStatus = 'succeeded'
      })
      .addMatcher(isAnyOf(...mutations.map((thunk) => thunk.rejected)), (state) => {
        state.saveStatus = 'failed'
      })
  },
})

export default candidatesSlice.reducer
