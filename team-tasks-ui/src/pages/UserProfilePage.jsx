import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import { useGetTasksQuery } from '../features/tasks/tasksApi'
import { STATUS_LABELS, TASK_STATUSES } from '../features/tasks/statuses'
import { selectUserById } from '../features/users/usersSlice'
import { getApiErrorMessage } from '../utils/errors'

export default function UserProfilePage() {
  const { userId } = useParams()
  const user = useSelector((state) => selectUserById(state, userId))
  const {
    data: tasks = [],
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetTasksQuery({ userId }, { skip: !user })

  const counts = TASK_STATUSES.reduce((accumulator, status) => {
    accumulator[status] = tasks.filter((task) => task.status === status).length
    return accumulator
  }, {})

  if (!user) {
    return null
  }

  return (
    <div className="profile">
      <section className="card">
        <h2>Профиль участника</h2>
        <dl className="data-list">
          <div>
            <dt>Имя</dt>
            <dd>{user.name}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${user.email}`}>{user.email}</a>
            </dd>
          </div>
          <div>
            <dt>ID участника</dt>
            <dd>
              <code>{user.id}</code>
            </dd>
          </div>
        </dl>
        <p className="muted small">
          Профиль хранится в <code>usersSlice</code> и загружается через fetch в
          собственном middleware.
        </p>
      </section>

      <section className="card">
        <div className="section-heading">
          <h2>Задачи участника</h2>
          {isFetching && !isLoading ? (
            <span className="fetching-marker">Обновляем…</span>
          ) : null}
        </div>

        {isLoading ? <LoadingState text="Считаем задачи…" compact /> : null}

        {isError ? (
          <ErrorState
            title="Не удалось получить задачи"
            message={getApiErrorMessage(error)}
            onRetry={refetch}
          />
        ) : null}

        {!isLoading && !isError ? (
          <>
            <div className="stat-grid">
              {TASK_STATUSES.map((status) => (
                <Link
                  key={status}
                  className={`stat stat-${status}`}
                  to={`/users/${userId}/tasks?status=${status}`}
                >
                  <span className="stat-value">{counts[status]}</span>
                  <span className="stat-label">{STATUS_LABELS[status]}</span>
                </Link>
              ))}
            </div>
            <Link className="button" to={`/users/${userId}/tasks`}>
              Открыть задачи участника
            </Link>
          </>
        ) : null}
      </section>
    </div>
  )
}
