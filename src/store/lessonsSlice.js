// Vožnje kandidata: dohvaćaju se pri otvaranju njegovih detalja.
// Nova vožnja odmah se dodaje u postojeći popis.
import { createAsyncThunk, createSlice, isAnyOf } from '@reduxjs/toolkit'
import * as lessonsService from '../services/lessonsService.js'
import { safePayload } from './safePayload.js'

export const fetchLessons = createAsyncThunk('lessons/fetch', safePayload(lessonsService.getByCandidate),)

export const createLesson = createAsyncThunk('lessons/create', safePayload(lessonsService.create))

export const changeLessonStatus = createAsyncThunk(
  'lessons/changeStatus',
  safePayload(({ id, status }) => lessonsService.update(id, { status })),
)

const mutations = [createLesson, changeLessonStatus]

const lessonsSlice = createSlice({
  name: 'lessons',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    saveStatus: 'idle',
    currentRequestId: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLessons.pending, (state, action) => {
        state.currentRequestId = action.meta.requestId
        state.items = []
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchLessons.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return
        state.currentRequestId = null
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchLessons.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return
        state.currentRequestId = null
        state.status = 'failed'
        state.error = action.payload ?? { message: action.error.message }
      })
      .addCase(createLesson.fulfilled, (state, action) => {
        state.items = [...state.items, action.payload]
      })
      .addCase(changeLessonStatus.fulfilled, (state, { payload }) => {
        state.items = state.items.map((item) => (item.id === payload.id ? payload : item))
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
