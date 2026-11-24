import { useDispatch, useSelector } from 'react-redux'
import { NavLink, Outlet, useParams } from 'react-router-dom'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import NotFoundState from '../components/NotFoundState'
import UserHeader from '../components/UserHeader'
import {
  selectUserById,
  selectUsersError,
  usersRequested,
} from '../features/users/usersSlice'
import { useLoadUsers } from '../features/users/useLoadUsers'

function tabClass({ isActive }) {
  return isActive ? 'tab is-active' : 'tab'
}

export default function UserLayout() {
  const { userId } = useParams()
  const dispatch = useDispatch()
  const status = useLoadUsers()
  const error = useSelector(selectUsersError)
  const user = useSelector((state) => selectUserById(state, userId))

  if (status === 'idle' || status === 'loading') {
    return <LoadingState text="Загружаем участника…" />
  }

  if (status === 'failed') {
    return (
      <ErrorState
        title="Не удалось загрузить команду"
        message={error}
        onRetry={() => dispatch(usersRequested())}
      />
    )
  }

  if (!user) {
    return (
      <NotFoundState
        title="Участник не найден"
        text={`Пользователя с ID «${userId}» нет в команде.`}
        backTo="/users"
        backLabel="К списку участников"
      />
    )
  }

  return (
    <section className="user-area">
      <UserHeader user={user} />

      <nav className="tabs" aria-label="Разделы участника">
        <NavLink end className={tabClass} to={`/users/${userId}`}>
          Профиль
        </NavLink>
        <NavLink className={tabClass} to={`/users/${userId}/tasks`}>
          Задачи
        </NavLink>
      </nav>

      <Outlet />
    </section>
  )
}
