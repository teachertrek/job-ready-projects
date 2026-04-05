# TaskBoard — Kanban Task Manager

A Trello-style Kanban board built with **React + Vite** — no external libraries needed.

## What I Built

- **3-column Kanban board** — To Do, In Progress, Done
- **Add / Edit / Delete tasks** via a modal form
- **Move tasks** between columns with ← Back and Forward → buttons
- **Priority filter** — filter all columns by High / Medium / Low
- **Stats bar** in header shows total tasks, done count, and urgent count
- **localStorage persistence** — tasks survive page refresh
- **Seed data** pre-populated so board looks useful on first load

## Concepts Demonstrated

| Concept | Where Used |
|---|---|
| useReducer | `useTasks.js` — all task state mutations go through a reducer |
| localStorage sync | `useTasks.js` — useEffect persists state after every change |
| Conditional rendering | Modal only mounts when `modalOpen` is true |
| Controlled form | `TaskModal.jsx` — every input tied to React state |
| Component composition | `App → Column → TaskCard` hierarchy |
| Lazy initializer | `useReducer(reducer, null, loadTasks)` — loads from localStorage once |

## No External API

This project uses **localStorage** as its "database" — intentional choice to show state management skills without needing a backend. Perfect for offline use.

## How to Run

```bash
npm install
npm run dev
```
