export default function ErrorState({
  title = 'Не удалось загрузить данные',
  message,
  onRetry,
  retryLabel = 'Повторить',
}) {
  return (
    <div className="state state-error" role="alert">
      <p className="state-title">{title}</p>
      {message ? <p className="state-text">{message}</p> : null}
      {onRetry ? (
        <button type="button" className="button button-secondary" onClick={onRetry}>
          {retryLabel}
        </button>
      ) : null}
    </div>
  )
}
