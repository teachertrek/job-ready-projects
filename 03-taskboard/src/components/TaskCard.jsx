import styles from './TaskCard.module.css'

const priorityColors = { high: '#e74c3c', medium: '#f39c12', low: '#2ecc71' }

export default function TaskCard({ task, onEdit, onDelete, onMove }) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span
          className={styles.priority}
          style={{ background: priorityColors[task.priority] + '20', color: priorityColors[task.priority] }}
        >
          {task.priority}
        </span>
        <div className={styles.actions}>
          <button onClick={() => onEdit(task)} title="Edit">✏️</button>
          <button onClick={() => onDelete(task.id)} title="Delete">🗑️</button>
        </div>
      </div>

      <h4 className={styles.title}>{task.title}</h4>
      {task.description && <p className={styles.desc}>{task.description}</p>}

      <div className={styles.moves}>
        {task.status !== 'todo' && (
          <button onClick={() => onMove(task.id, task.status === 'inprogress' ? 'todo' : 'inprogress')}>
            ← Back
          </button>
        )}
        {task.status !== 'done' && (
          <button onClick={() => onMove(task.id, task.status === 'todo' ? 'inprogress' : 'done')} className={styles.forward}>
            Forward →
          </button>
        )}
      </div>
    </div>
  )
}
