import { Link } from 'react-router-dom'

export default function EmptyState({
  title,
  text,
  actionLabel,
  actionTo,
  children,
}) {
  return (
    <div className="state state-empty">
      <h2 className="state-title">{title}</h2>
      {text ? <p className="state-text">{text}</p> : null}
      {actionLabel && actionTo ? (
        <Link className="button" to={actionTo}>
          {actionLabel}
        </Link>
      ) : null}
      {children}
    </div>
  )
}
