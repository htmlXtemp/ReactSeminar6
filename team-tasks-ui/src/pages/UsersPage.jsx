import { useDispatch, useSelector } from 'react-redux'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import UserCard from '../components/UserCard'
import {
  selectUsersError,
  selectUsersItems,
  selectUsersStatus,
  usersRequested,
} from '../features/users/usersSlice'
import { useLoadUsers } from '../features/users/useLoadUsers'
import { pluralize } from '../utils/pluralize'

export default function UsersPage() {
  const dispatch = useDispatch()
  const users = useSelector(selectUsersItems)
  const status = useSelector(selectUsersStatus)
  const error = useSelector(selectUsersError)
  useLoadUsers()

  return (
    <section>
      <header className="page-heading">
        <p className="eyebrow">Команда</p>
        <h1>Участники команды</h1>
        <p className="muted">
          Откройте профиль участника, чтобы перейти к его задачам. Избранное
          синхронизируется между списком, профилем и счётчиком в шапке.
        </p>
      </header>

      {status === 'idle' || status === 'loading' ? (
        <LoadingState text="Загружаем команду…" />
      ) : null}

      {status === 'failed' ? (
        <ErrorState
          title="Не удалось загрузить команду"
          message={error}
          onRetry={() => dispatch(usersRequested())}
        />
      ) : null}

      {status === 'succeeded' ? (
        users.length > 0 ? (
          <>
            <div className="list-meta">
              <span className="pill">
                {users.length}{' '}
                {pluralize(users.length, 'участник', 'участника', 'участников')}
              </span>
              <span className="muted small">
                Данные получены через fetch в middleware
              </span>
            </div>
            <div className="user-grid">
              {users.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          </>
        ) : (
          <div className="state state-empty">
            <h2 className="state-title">В команде пока нет участников</h2>
            <p className="state-text">
              API вернул пустой список. Проверьте файл <code>data/db.json</code>.
            </p>
          </div>
        )
      ) : null}
    </section>
  )
}
