import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE_URL } from '../../api/config'

export const tasksApi = createApi({
  reducerPath: 'tasksApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  tagTypes: ['Task'],
  endpoints: (build) => ({
    getTasks: build.query({
      query: (params) => ({ url: 'tasks', params }),
      providesTags: (items = []) => [
        { type: 'Task', id: 'LIST' },
        ...items.map(({ id }) => ({ type: 'Task', id })),
      ],
    }),
    getTask: build.query({
      query: (taskId) => `tasks/${taskId}`,
      providesTags: (_result, _error, taskId) => [{ type: 'Task', id: taskId }],
    }),
    addTask: build.mutation({
      query: (body) => ({ url: 'tasks', method: 'POST', body }),
      invalidatesTags: [{ type: 'Task', id: 'LIST' }],
    }),
    updateTask: build.mutation({
      query: ({ id, ...patch }) => ({
        url: `tasks/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: (_result, error, { id }) =>
        error
          ? []
          : [
              { type: 'Task', id },
              { type: 'Task', id: 'LIST' },
            ],
    }),
    deleteTask: build.mutation({
      query: (taskId) => ({ url: `tasks/${taskId}`, method: 'DELETE' }),
      invalidatesTags: (_result, error, taskId) =>
        error
          ? []
          : [
              { type: 'Task', id: taskId },
              { type: 'Task', id: 'LIST' },
            ],
    }),
  }),
})

export const {
  useGetTasksQuery,
  useGetTaskQuery,
  useAddTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = tasksApi
