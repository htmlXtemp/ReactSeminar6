import { configureStore } from '@reduxjs/toolkit'
import { tasksApi } from '../features/tasks/tasksApi'
import uiReducer from '../features/ui/uiSlice'
import { usersMiddleware } from '../features/users/usersMiddleware'
import usersReducer from '../features/users/usersSlice'

export const store = configureStore({
  reducer: {
    users: usersReducer,
    ui: uiReducer,
    [tasksApi.reducerPath]: tasksApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(usersMiddleware, tasksApi.middleware),
})
