# NewsFlow — Blog Reader

A Medium-style blog reader built with **React + Vite**.

## What I Built

- **Post listing** with search (client-side filter using `useMemo`) and **pagination**
- **Post detail page** — fetches the post + its comments in parallel (two `useFetch` calls)
- **Authors page** — grid of all authors fetched from JSONPlaceholder `/users`
- **User profile page** — shows author info + all their posts
- **Generic `useFetch` hook** — one reusable hook for every API call in the app

## Concepts Demonstrated

| Concept | Where Used |
|---|---|
| Custom reusable hook | `useFetch.js` — used across all pages |
| useMemo | `Home.jsx` — avoids re-filtering on every keystroke |
| React Router v6 (nested) | 4 routes including dynamic `:id` params |
| Parallel API calls | `PostDetail.jsx` — post + comments fetched simultaneously |
| Active NavLink styling | `Navbar.jsx` — highlights current page |
| Client-side pagination | `Home.jsx` — slices filtered array |

## API Used

**JSONPlaceholder** — `https://jsonplaceholder.typicode.com`
- `/posts` — 100 blog posts
- `/posts/:id/comments` — 5 comments per post
- `/users` — 10 authors with full profile data
- No API key needed, completely free

## How to Run

```bash
npm install
npm run dev
```
