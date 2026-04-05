import TaskCard from './TaskCard'
import styles from './Column.module.css'

const columnMeta = {
  todo:       { label: 'To Do',       color: '#6c63ff' },
  inprogress: { label: 'In Progress', color: '#f39c12' },
  done:       { label: 'Done',        color: '#2ecc71' },
}

export default function Column({ status, tasks, onEdit, onDelete, onMove }) {
  const { label, color } = columnMeta[status]
  const filtered = tasks.filter(t => t.status === status)

  return (
    <div className={styles.column}>
      <div className={styles.header} style={{ borderTopColor: color }}>
        <h3 style={{ color }}>{label}</h3>
        <span className={styles.count} style={{ background: color + '20', color }}>
          {filtered.length}
        </span>
      </div>
      <div className={styles.cards}>
        {filtered.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onMove={onMove}
          />
        ))}
        {filtered.length === 0 && (
          <p className={styles.empty}>No tasks here</p>
        )}
      </div>
    </div>
  )
}
