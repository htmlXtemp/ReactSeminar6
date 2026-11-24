import { useDispatch, useSelector } from 'react-redux'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import UserCard from '../components/UserCard'
import {
  selectFavoriteCount,
  selectFavoriteUsers,
} from '../features/ui/uiSlice'
import {
  selectUsersError,
  usersRequested,
} from '../features/users/usersSlice'
import { useLoadUsers } from '../features/users/useLoadUsers'
import { pluralize } from '../utils/pluralize'

export default function FavoritesPage() {
  const dispatch = useDispatch()
  const status = useLoadUsers()
  const error = useSelector(selectUsersError)
  const favoriteUsers = useSelector(selectFavoriteUsers)
  const favoriteCount = useSelector(selectFavoriteCount)

  return (
    <section>
      <header className="page-heading">
        <p className="eyebrow">Избранное</p>
        <h1>Избранные участники</h1>
        <p className="muted">
          В <code>uiSlice</code> хранятся только ID участников. Список, профиль
          и счётчик в шапке читают одно и то же состояние.
        </p>
      </header>

      {status === 'idle' || status === 'loading' ? (
        <LoadingState text="Загружаем избранное…" />
      ) : null}

      {status === 'failed' ? (
        <ErrorState
          title="Не удалось загрузить команду"
          message={error}
          onRetry={() => dispatch(usersRequested())}
        />
      ) : null}

      {status === 'succeeded' ? (
        <>
          <div className="list-meta">
            <span className="pill">
              {favoriteCount}{' '}
              {pluralize(
                favoriteCount,
                'участник',
                'участника',
                'участников',
              )}{' '}
              в избранном
            </span>
            <span className="muted small">
              Добавление и удаление сразу видно во всех разделах
            </span>
          </div>

          {favoriteUsers.length > 0 ? (
            <div className="user-grid">
              {favoriteUsers.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="В избранном пока никого нет"
              text="Откройте список команды и добавьте участников звёздочкой."
              actionLabel="Перейти к команде"
              actionTo="/users"
            />
          )}
        </>
      ) : null}
    </section>
  )
}
