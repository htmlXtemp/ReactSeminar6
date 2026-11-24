import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

export default function TaskCard({ task }) {
  return (
    <article className="task-card">
      <div className="task-card-body">
        <Link className="task-link" to={`/tasks/${task.id}`}>
          {task.title}
        </Link>
        <p className="muted small">Открыть, чтобы изменить название или статус</p>
      </div>
      <StatusBadge status={task.status} />
    </article>
  )
}
