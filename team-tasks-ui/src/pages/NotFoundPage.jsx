import NotFoundState from '../components/NotFoundState'

export default function NotFoundPage() {
  return (
    <NotFoundState
      text="Такого маршрута нет. Проверьте адрес или вернитесь к списку участников."
      backTo="/users"
      backLabel="К списку участников"
    />
  )
}
