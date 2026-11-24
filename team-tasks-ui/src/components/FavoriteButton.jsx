import { useDispatch, useSelector } from 'react-redux'
import { selectFavoriteUserIds, toggleFavorite } from '../features/ui/uiSlice'

export default function FavoriteButton({ userId, compact = false }) {
  const isFavorite = useSelector((state) =>
    selectFavoriteUserIds(state).includes(userId),
  )
  const dispatch = useDispatch()

  return (
    <button
      type="button"
      className={`favorite-button${isFavorite ? ' is-favorite' : ''}${
        compact ? ' favorite-button-compact' : ''
      }`}
      aria-pressed={isFavorite}
      title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      onClick={() => dispatch(toggleFavorite(userId))}
    >
      <span className="favorite-star" aria-hidden="true">
        {isFavorite ? '★' : '☆'}
      </span>
      {compact ? null : (
        <span>{isFavorite ? 'В избранном' : 'В избранное'}</span>
      )}
    </button>
  )
}
