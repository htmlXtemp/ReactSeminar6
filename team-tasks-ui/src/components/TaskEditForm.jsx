import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  useDeleteTaskMutation,
  useUpdateTaskMutation,
} from '../features/tasks/tasksApi'
import { STATUS_LABELS, TASK_STATUSES } from '../features/tasks/statuses'
import { getApiErrorMessage } from '../utils/errors'

export default function TaskEditForm({ task }) {
  const navigate = useNavigate()
  const [updateTask, { isLoading: isSaving, error: saveError }] =
    useUpdateTaskMutation()
  const [deleteTask, { isLoading: isDeleting, error: deleteError }] =
    useDeleteTaskMutation()

  const [title, setTitle] = useState(task.title)
  const [status, setStatus] = useState(task.status)
  const [validationError, setValidationError] = useState('')
  const [saved, setSaved] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setSaved(false)

    if (!title.trim()) {
      setValidationError('Название задачи не может быть пустым.')
      return
    }

    setValidationError('')

    try {
      await updateTask({ id: task.id, title: title.trim(), status }).unwrap()
      setSaved(true)
    } catch {
      // введённые значения не сбрасываем — пользователь может повторить.
    }
  }

  async function handleDelete() {
    if (!window.confirm('Удалить задачу? Это действие нельзя отменить.')) {
      return
    }

    try {
      await deleteTask(task.id).unwrap()
      navigate(`/users/${task.userId}/tasks`, { replace: true })
    } catch {
      // ошибка удаления выводится ниже из состояния mutation.
    }
  }

  return (
    <form className="card form task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label className="field field-grow">
          <span>Название задачи</span>
          <input
            value={title}
            onChange={(event) => {
              setTitle(event.target.value)
              setSaved(false)
              if (validationError) {
                setValidationError('')
              }
            }}
            placeholder="Название задачи"
            maxLength={200}
          />
        </label>
        <label className="field">
          <span>Статус</span>
          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value)
              setSaved(false)
            }}
          >
            {TASK_STATUSES.map((value) => (
              <option key={value} value={value}>
                {STATUS_LABELS[value]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <dl className="task-meta">
        <div>
          <dt>ID задачи</dt>
          <dd>
            <code>{task.id}</code>
          </dd>
        </div>
        <div>
          <dt>Участник</dt>
          <dd>
            <Link to={`/users/${task.userId}/tasks`}>
              ID {task.userId} → задачи
            </Link>
          </dd>
        </div>
      </dl>

      {validationError ? (
        <p className="form-message form-error" role="alert">
          {validationError}
        </p>
      ) : null}
      {saveError ? (
        <p className="form-message form-error" role="alert">
          {getApiErrorMessage(saveError, 'Не удалось сохранить задачу.')}
        </p>
      ) : null}
      {deleteError ? (
        <p className="form-message form-error" role="alert">
          {getApiErrorMessage(deleteError, 'Не удалось удалить задачу.')}
        </p>
      ) : null}
      {saved ? (
        <p className="form-message form-success" role="status">
          Изменения сохранены на сервере.
        </p>
      ) : null}

      <div className="form-actions">
        <button className="button" type="submit" disabled={isSaving || isDeleting}>
          {isSaving ? 'Сохраняем…' : 'Сохранить'}
        </button>
        <button
          className="button button-danger"
          type="button"
          onClick={handleDelete}
          disabled={isSaving || isDeleting}
        >
          {isDeleting ? 'Удаляем…' : 'Удалить задачу'}
        </button>
      </div>
    </form>
  )
}
