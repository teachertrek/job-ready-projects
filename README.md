# 5 Job-Ready React Projects

Five production-quality React + Vite projects built for a fresher resume. Each uses real fake APIs, modern React patterns, and clean CSS Modules styling.

---

## Projects

| # | Project | API Used | Key Skills |
|---|---------|----------|-----------|
| 1 | [ShopEase](./01-shopease) | DummyJSON Products | Context API, useReducer, React Router, Custom Hook |
| 2 | [NewsFlow](./02-newsflow) | JSONPlaceholder Posts | Generic useFetch hook, useMemo, Pagination, Nested Routes |
| 3 | [TaskBoard](./03-taskboard) | None (localStorage) | useReducer, CRUD Modal, Kanban UI, Persistence |
| 4 | [UserHub](./04-userhub) | DummyJSON Users | useMemo search+sort, Data normalization, Modal |
| 5 | [RecipeApp](./05-recipeapp) | DummyJSON Recipes | Two custom hooks, Favorites, Multi-filter, Lazy init |

---

## How to Run Any Project

```bash
cd 01-shopease   # or 02-newsflow, 03-taskboard, 04-userhub, 05-recipeapp
npm install
npm run dev
```

---

## What Each Project Demonstrates for a Resume

### ShopEase — E-Commerce Store
- Global cart state with **Context API + useReducer** (same pattern used at companies like Flipkart)
- **React Router v6** with dynamic routes (`/product/:id`)
- Custom hook separates data fetching from UI

### NewsFlow — Blog Reader
- **Reusable generic hook** (`useFetch`) used across 4 different pages
- **useMemo** prevents expensive re-filtering on every keystroke
- **Pagination** — slices data array, shows page X of Y

### TaskBoard — Kanban Board
- Full **CRUD** (Create, Read, Update, Delete) with no backend
- **useReducer** with a proper reducer function (industry pattern)
- **localStorage persistence** — data survives page refresh

### UserHub — User Directory
- **100 users** fetched and displayed in a searchable, sortable grid
- **Data normalization** — transforms raw API shape to a predictable internal format
- **Derived state** — filtered/sorted list computed from source, never stored separately

### RecipeApp — Recipe Finder
- **Two custom hooks** (`useRecipes`, `useFavorites`) with clear separation of concerns
- **Lazy state initializer** — reads localStorage once, not on every render
- **Multi-filter** — combines API search + client-side cuisine/meal filters

---

## Tech Stack

- **React 18** — hooks only, no class components
- **Vite 5** — fast dev server, instant HMR
- **React Router v6** (where needed)
- **CSS Modules** — scoped styles, no conflicts
- **No UI libraries** — all styles written from scratch to show CSS skills
