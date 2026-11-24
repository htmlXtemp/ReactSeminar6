import { getInitials } from '../utils/initials'
import FavoriteButton from './FavoriteButton'

export default function UserHeader({ user }) {
  return (
    <header className="user-header">
      <span className="avatar avatar-large" aria-hidden="true">
        {getInitials(user.name)}
      </span>
      <div className="user-header-body">
        <p className="eyebrow">Участник команды</p>
        <h1>{user.name}</h1>
        <p className="muted">
          {user.email} · ID: <code>{user.id}</code>
        </p>
      </div>
      <FavoriteButton userId={user.id} />
    </header>
  )
}
