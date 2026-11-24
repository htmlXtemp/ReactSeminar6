import { Link } from 'react-router-dom'

export default function NotFoundState({
  title = 'Страница не найдена',
  text,
  backTo = '/users',
  backLabel = 'Вернуться к команде',
}) {
  return (
    <div className="state state-empty">
      <p className="state-code" aria-hidden="true">
        404
      </p>
      <h1 className="state-title">{title}</h1>
      {text ? <p className="state-text">{text}</p> : null}
      <Link className="button" to={backTo}>
        {backLabel}
      </Link>
    </div>
  )
}
