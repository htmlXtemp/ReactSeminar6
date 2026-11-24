import { Link } from 'react-router-dom'
import { getInitials } from '../utils/initials'
import FavoriteButton from './FavoriteButton'

export default function UserCard({ user }) {
  return (
    <article className="user-card">
      <span className="avatar" aria-hidden="true">
        {getInitials(user.name)}
      </span>
      <div className="user-card-body">
        <h2>
          <Link to={`/users/${user.id}`}>{user.name}</Link>
        </h2>
        <p className="muted">{user.email}</p>
      </div>
      <FavoriteButton userId={user.id} compact />
    </article>
  )
}
