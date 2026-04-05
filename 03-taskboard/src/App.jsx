import { useState } from 'react'
import { useTasks } from './hooks/useTasks'
import Column from './components/Column'
import TaskModal from './components/TaskModal'
import styles from './App.module.css'

export default function App() {
  const { tasks, addTask, updateTask, deleteTask, moveTask } = useTasks()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [filter, setFilter] = useState('all')

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.priority === filter)

  function handleEdit(task) {
    setEditingTask(task)
    setModalOpen(true)
  }

  function handleSave(form) {
    if (editingTask) {
      updateTask({ ...editingTask, ...form })
    } else {
      addTask(form)
    }
    setEditingTask(null)
  }

  function handleClose() {
    setModalOpen(false)
    setEditingTask(null)
  }

  const stats = {
    total: tasks.length,
    done: tasks.filter(t => t.status === 'done').length,
    high: tasks.filter(t => t.priority === 'high' && t.status !== 'done').length,
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <h1>📋 TaskBoard</h1>
          <div className={styles.stats}>
            <span>{stats.total} tasks</span>
            <span>✅ {stats.done} done</span>
            {stats.high > 0 && <span className={styles.urgent}>🔴 {stats.high} urgent</span>}
          </div>
        </div>
        <div className={styles.headerRight}>
          <select value={filter} onChange={e => setFilter(e.target.value)} className={styles.filter}>
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button onClick={() => setModalOpen(true)} className={styles.addBtn}>+ New Task</button>
        </div>
      </header>

      <main className={styles.board}>
        {['todo', 'inprogress', 'done'].map(status => (
          <Column
            key={status}
            status={status}
            tasks={filteredTasks}
            onEdit={handleEdit}
            onDelete={deleteTask}
            onMove={moveTask}
          />
        ))}
      </main>

      {modalOpen && (
        <TaskModal
          task={editingTask}
          onSave={handleSave}
          onClose={handleClose}
        />
      )}
    </div>
  )
}
