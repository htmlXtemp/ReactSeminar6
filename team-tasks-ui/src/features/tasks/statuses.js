export const TASK_STATUSES = ['todo', 'doing', 'done']

export const STATUS_LABELS = {
  todo: 'К выполнению',
  doing: 'В работе',
  done: 'Готово',
}

export const FILTER_OPTIONS = [
  { value: 'all', label: 'Все' },
  ...TASK_STATUSES.map((value) => ({ value, label: STATUS_LABELS[value] })),
]

export function isTaskStatus(value) {
  return TASK_STATUSES.includes(value)
}
