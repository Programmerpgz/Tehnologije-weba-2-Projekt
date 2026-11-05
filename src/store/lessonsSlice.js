// Vožnje jednog kandidata (onog čiji se detalji gledaju). Isti princip keša kao kod kandidata:
// popis se ne dohvaća ponovno za istog kandidata, osim ako ga je izmjena poništila (isStale).
import { createAsyncThunk, createSlice, isAnyOf } from '@reduxjs/toolkit'
import * as lessonsService from '../services/lessonsService.js'
import { safePayload } from './safePayload.js'

export const fetchLessons = createAsyncThunk('lessons/fetch', safePayload(lessonsService.getByCandidate), {
  condition: (candidateId, { getState }) => {
    const { lessons } = getState()
    const isSameCandidate = lessons.candidateId === candidateId
    const isLoading = isSameCandidate && lessons.status === 'loading'
    const isCached = isSameCandidate && lessons.status === 'succeeded' && !lessons.isStale
    return !isLoading && !isCached
  },
})

export const createLesson = createAsyncThunk('lessons/create', safePayload(lessonsService.create))

export const changeLessonStatus = createAsyncThunk(
  'lessons/changeStatus',
  safePayload(({ id, status }) => lessonsService.update(id, { status })),
)

const mutations = [createLesson, changeLessonStatus]

const lessonsSlice = createSlice({
  name: 'lessons',
  initialState: {
    candidateId: null, // čije vožnje trenutno stoje u items
    items: [],
    status: 'idle',
    error: null,
    isStale: false,
    saveStatus: 'idle',
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLessons.pending, (state, action) => {
        if (state.candidateId !== action.meta.arg) {
          state.candidateId = action.meta.arg
          state.items = []
        }
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchLessons.fulfilled, (state, action) => {
        // Odgovor za kandidata kojeg je korisnik u međuvremenu napustio se zanemaruje.
        if (action.meta.arg !== state.candidateId) return
        state.status = 'succeeded'
        state.items = action.payload
        state.isStale = false
      })
      .addCase(fetchLessons.rejected, (state, action) => {
        if (action.meta.arg !== state.candidateId) return
        state.status = 'failed'
        state.error = action.payload ?? { message: action.error.message }
      })
      .addCase(createLesson.fulfilled, (state) => {
        state.isStale = true
      })
      .addCase(changeLessonStatus.fulfilled, (state, { payload }) => {
        state.items = state.items.map((item) => (item.id === payload.id ? payload : item))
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

export default lessonsSlice.reducer
