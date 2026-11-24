// базовый адрес локального API из README.
// при необходимости его можно переопределить в .env файле: VITE_API_URL=...
export const API_URL = (
  import.meta.env.VITE_API_URL ?? 'http://localhost:3001'
).replace(/\/+$/, '')

export const API_BASE_URL = `${API_URL}/`
