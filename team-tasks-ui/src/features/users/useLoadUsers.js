import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectUsersStatus, usersRequested } from './usersSlice'

// загружаем команду при прямом входе, только если её ещё нет в store.
export function useLoadUsers() {
  const dispatch = useDispatch()
  const status = useSelector(selectUsersStatus)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(usersRequested())
    }
  }, [status, dispatch])

  return status
}
