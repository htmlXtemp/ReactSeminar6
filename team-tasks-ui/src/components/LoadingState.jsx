export default function LoadingState({
  text = 'Загружаем данные…',
  compact = false,
}) {
  return (
    <div
      className={`state state-loading${compact ? ' state-compact' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="spinner" aria-hidden="true" />
      <p className="state-text">{text}</p>
    </div>
  )
}
