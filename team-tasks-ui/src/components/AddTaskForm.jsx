import { useState } from 'react'
import { useAddTaskMutation } from '../features/tasks/tasksApi'
import { STATUS_LABELS, TASK_STATUSES } from '../features/tasks/statuses'
import { getApiErrorMessage } from '../utils/errors'

export default function AddTaskForm({ userId, defaultStatus = 'todo' }) {
  const [addTask, { isLoading, error }] = useAddTaskMutation()
  const [title, setTitle] = useState('')
  const [status, setStatus] = useState(defaultStatus)
  const [validationError, setValidationError] = useState('')
  const [success, setSuccess] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setSuccess(false)

    if (!title.trim()) {
      setValidationError('Введите непустое название задачи.')
      return
    }

    setValidationError('')

    try {
      await addTask({ userId, title: title.trim(), status }).unwrap()
      setTitle('')
      setSuccess(true)
    } catch {
      // значения формы остаются на месте, текст ошибки берём из mutation.
    }
  }

  return (
    <form className="card form add-task-form" onSubmit={handleSubmit} noValidate>
      <h2>Новая задача</h2>
      <div className="form-row">
        <label className="field field-grow">
          <span>Название</span>
          <input
            value={title}
            onChange={(event) => {
              setTitle(event.target.value)
              if (validationError) {
                setValidationError('')
              }
            }}
            placeholder="Например, подготовить отчёт"
            maxLength={200}
          />
        </label>
        <label className="field">
          <span>Статус</span>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            {TASK_STATUSES.map((value) => (
              <option key={value} value={value}>
                {STATUS_LABELS[value]}
              </option>
            ))}
          </select>
        </label>
        <button className="button" type="submit" disabled={isLoading}>
          {isLoading ? 'Добавляем…' : 'Добавить задачу'}
        </button>
      </div>
      {validationError ? (
        <p className="form-message form-error" role="alert">
          {validationError}
        </p>
      ) : null}
      {error ? (
        <p className="form-message form-error" role="alert">
          {getApiErrorMessage(error, 'Не удалось создать задачу.')}
        </p>
      ) : null}
      {success ? (
        <p className="form-message form-success" role="status">
          Задача создана.
        </p>
      ) : null}
    </form>
  )
}
