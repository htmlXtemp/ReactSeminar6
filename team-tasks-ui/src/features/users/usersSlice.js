import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
  requestId: null,
}

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    usersRequested(state) {
      state.error = null
    },
    usersLoading(state, { payload }) {
      state.status = 'loading'
      state.error = null
      state.requestId = payload.requestId
    },
    usersLoaded(state, { payload }) {
      // защита от устаревших ответов: применяем только последний запрос.
      if (payload.requestId !== state.requestId) {
        return
      }
      state.items = payload.items
      state.status = 'succeeded'
      state.error = null
    },
    usersFailed(state, { payload }) {
      if (payload.requestId !== state.requestId) {
        return
      }
      state.error = payload.message
      state.status = 'failed'
    },
  },
})

export const {
  usersRequested,
  usersLoading,
  usersLoaded,
  usersFailed,
} = usersSlice.actions

export const selectUsersItems = (state) => state.users.items
export const selectUsersStatus = (state) => state.users.status
export const selectUsersError = (state) => state.users.error
export const selectUserById = (state, userId) =>
  state.users.items.find((user) => user.id === userId)

export default usersSlice.reducer
