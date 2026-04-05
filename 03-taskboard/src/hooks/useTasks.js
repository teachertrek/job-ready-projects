import { useReducer, useEffect } from 'react'

const STORAGE_KEY = 'taskboard_tasks'

// Seed tasks so the board looks populated on first load
const defaultTasks = [
  { id: 1, title: 'Design landing page mockup', description: 'Create wireframes in Figma', priority: 'high', status: 'todo', createdAt: Date.now() },
  { id: 2, title: 'Set up React project', description: 'Vite + React + CSS Modules', priority: 'high', status: 'inprogress', createdAt: Date.now() },
  { id: 3, title: 'Write unit tests', description: 'Cover main components', priority: 'medium', status: 'todo', createdAt: Date.now() },
  { id: 4, title: 'Deploy to Vercel', description: 'Connect GitHub repo and deploy', priority: 'low', status: 'done', createdAt: Date.now() },
  { id: 5, title: 'Fix navbar mobile bug', description: 'Hamburger menu not closing', priority: 'medium', status: 'inprogress', createdAt: Date.now() },
]

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : defaultTasks
  } catch {
    return defaultTasks
  }
}

function tasksReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { ...action.payload, id: Date.now(), createdAt: Date.now() }]
    case 'UPDATE':
      return state.map(t => t.id === action.payload.id ? { ...t, ...action.payload } : t)
    case 'DELETE':
      return state.filter(t => t.id !== action.payload)
    case 'MOVE':
      return state.map(t => t.id === action.payload.id ? { ...t, status: action.payload.status } : t)
    default:
      return state
  }
}

export function useTasks() {
  const [tasks, dispatch] = useReducer(tasksReducer, null, loadTasks)

  // Persist to localStorage every time tasks change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (task) => dispatch({ type: 'ADD', payload: task })
  const updateTask = (task) => dispatch({ type: 'UPDATE', payload: task })
  const deleteTask = (id) => dispatch({ type: 'DELETE', payload: id })
  const moveTask = (id, status) => dispatch({ type: 'MOVE', payload: { id, status } })

  return { tasks, addTask, updateTask, deleteTask, moveTask }
}
