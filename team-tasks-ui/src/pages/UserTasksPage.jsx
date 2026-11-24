import { useSelector } from 'react-redux'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import AddTaskForm from '../components/AddTaskForm'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import TaskCard from '../components/TaskCard'
import { useGetTasksQuery } from '../features/tasks/tasksApi'
import { FILTER_OPTIONS, isTaskStatus } from '../features/tasks/statuses'
import { selectUserById } from '../features/users/usersSlice'
import { getApiErrorMessage } from '../utils/errors'
import { pluralize } from '../utils/pluralize'

export default function UserTasksPage() {
  const { userId } = useParams()
  const user = useSelector((state) => selectUserById(state, userId))
  const [searchParams, setSearchParams] = useSearchParams()

  const rawStatus = searchParams.get('status') ?? 'all'
  const status = isTaskStatus(rawStatus) ? rawStatus : undefined
  const activeFilter = status ?? 'all'

  const params = status ? { userId, status } : { userId }

  const {
    currentData,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetTasksQuery(params, { skip: !userId })

  const tasks = currentData ?? []

  function changeStatus(value) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous)
      if (value === 'all') {
        next.delete('status')
      } else {
        next.set('status', value)
      }
      return next
    })
  }

  return (
    <div className="user-tasks">
      <div className="page-heading page-heading-row">
        <div>
          <p className="eyebrow">Задачи</p>
          <h1>Задачи участника</h1>
          <p className="muted">
            Фильтр хранится в URL: <code>?status=todo</code>. Кнопка «Назад»
            возвращает и адрес, и список.
          </p>
        </div>
        <div className="page-heading-side">
          {isFetching && !isLoading ? (
            <span className="fetching-marker">Обновляем…</span>
          ) : null}
          <button
            type="button"
            className="button button-secondary"
            onClick={refetch}
            disabled={isLoading || isFetching}
          >
            Обновить
          </button>
        </div>
      </div>

      <div className="list-meta">
        <span className="pill">
          {user ? user.name : `ID ${userId}`} · {tasks.length}{' '}
          {pluralize(tasks.length, 'задача', 'задачи', 'задач')}
        </span>
        <Link className="text-link" to={`/users/${userId}`}>
          ← Профиль участника
        </Link>
      </div>

      <div
        className="filters"
        role="group"
        aria-label="Фильтр задач по статусу"
      >
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`chip${activeFilter === option.value ? ' is-active' : ''}`}
            aria-pressed={activeFilter === option.value}
            onClick={() => changeStatus(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <AddTaskForm
        key={status ?? 'all'}
        userId={userId}
        defaultStatus={status ?? 'todo'}
      />

      {isLoading ? <LoadingState text="Загружаем задачи…" /> : null}

      {isError ? (
        <ErrorState
          title="Не удалось получить задачи"
          message={getApiErrorMessage(error)}
          onRetry={refetch}
        />
      ) : null}

      {!isLoading && !isError && tasks.length === 0 ? (
        <EmptyState
          title="В этом списке пока нет задач"
          text="Создайте задачу в форме выше или выберите другой фильтр."
        />
      ) : null}

      {!isLoading && tasks.length > 0 ? (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      ) : null}
    </div>
  )
}
