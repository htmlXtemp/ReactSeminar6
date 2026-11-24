import { useSelector } from 'react-redux'
import { NavLink, Outlet } from 'react-router-dom'
import { API_URL } from '../api/config'
import { selectFavoriteCount } from '../features/ui/uiSlice'

function navClass({ isActive }) {
  return isActive ? 'nav-link is-active' : 'nav-link'
}

export default function AppLayout() {
  const favoritesCount = useSelector(selectFavoriteCount)

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-inner">
          <NavLink className="brand" to="/users">
            <span className="brand-mark" aria-hidden="true">
              T
            </span>
            <span className="brand-text">
              <strong>Командный трекер</strong>
              <small>задачи команды</small>
            </span>
          </NavLink>

          <nav className="app-nav" aria-label="Основная навигация">
            <NavLink className={navClass} to="/users">
              Команда
            </NavLink>
            <NavLink className={navClass} to="/favorites">
              Избранное
              <span
                className="counter"
                aria-label={`Избранных участников: ${favoritesCount}`}
              >
                {favoritesCount}
              </span>
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>
          SPA на React, Redux Toolkit и RTK Query. API:{' '}
          <code>{API_URL}</code>
        </p>
      </footer>
    </div>
  )
}
