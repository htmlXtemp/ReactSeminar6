export function getApiErrorMessage(
  error,
  fallback = 'Не удалось выполнить запрос.',
) {
  if (!error) {
    return fallback
  }
  if (typeof error === 'string') {
    return error
  }

  if (typeof error.data?.message === 'string' && error.data.message) {
    return error.data.message
  }
  if (typeof error.error === 'string' && error.error) {
    return error.error
  }
  if (typeof error.message === 'string' && error.message) {
    return error.message
  }

  return fallback
}

export function isNotFoundError(error) {
  return error?.status === 404
}
