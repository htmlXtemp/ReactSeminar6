import { Link, useParams } from 'react-router-dom'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import NotFoundState from '../components/NotFoundState'
import StatusBadge from '../components/StatusBadge'
import TaskEditForm from '../components/TaskEditForm'
import { useGetTaskQuery } from '../features/tasks/tasksApi'
import { getApiErrorMessage, isNotFoundError } from '../utils/errors'

export default function TaskPage() {
  const { taskId } = useParams()
  const { data: task, isLoading, isFetching, isError, error, refetch } =
    useGetTaskQuery(taskId)

  if (isLoading) {
    return <LoadingState text="Загружаем задачу…" />
  }

  if (!task && isError) {
    if (isNotFoundError(error)) {
      return (
        <NotFoundState
          title="Задача не найдена"
          text={`Задачи с ID «${taskId}» нет в API.`}
          backTo="/users"
          backLabel="К списку участников"
        />
      )
    }

    return (
      <ErrorState
        title="Не удалось загрузить задачу"
        message={getApiErrorMessage(error)}
        onRetry={refetch}
      />
    )
  }

  if (!task) {
    return null
  }

  return (
    <section className="task-page">
      <p className="breadcrumbs">
        <Link to={`/users/${task.userId}/tasks`}>
          ← Задачи участника (ID {task.userId})
        </Link>
      </p>

      <div className="page-heading page-heading-row">
        <div>
          <p className="eyebrow">Задача</p>
          <h1>{task.title}</h1>
        </div>
        <div className="task-heading-side">
          <StatusBadge status={task.status} />
          {isFetching ? (
            <span className="fetching-marker">Обновляем…</span>
          ) : null}
        </div>
      </div>

      {isError ? (
        <div className="inline-alert" role="alert">
          <span>{getApiErrorMessage(error)}</span>
          <button type="button" className="button button-secondary" onClick={refetch}>
            Повторить
          </button>
        </div>
      ) : null}

      <TaskEditForm key={task.id} task={task} />
    </section>
  )
}
