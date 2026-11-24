import { API_URL } from '../../api/config'
import {
  usersFailed,
  usersLoaded,
  usersLoading,
  usersRequested,
} from './usersSlice'

// отдельная async-функция: fetch живёт в middleware, а не в компонентах.
async function loadUsers(dispatch) {
  const requestId = crypto.randomUUID()
  dispatch(usersLoading({ requestId }))

  try {
    const response = await fetch(`${API_URL}/users`)
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const items = await response.json()
    dispatch(usersLoaded({ requestId, items }))
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    dispatch(
      usersFailed({
        requestId,
        message: `Не удалось загрузить команду: ${message}`,
      }),
    )
  }
}

export const usersMiddleware = (api) => (next) => (action) => {
  // сначала пропускаем action дальше и сохраняем результат dispatch.
  const result = next(action)

  if (
    usersRequested.match(action) &&
    api.getState().users.status !== 'loading'
  ) {
    // не ждём завершения и не задерживаем синхронный dispatch.
    void loadUsers(api.dispatch)
  }

  return result
}
