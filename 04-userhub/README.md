# UserHub — User Directory

An employee/user directory app built with **React + Vite**.

## What I Built

- **100-user grid** fetched from DummyJSON API
- **Real-time search** filtering by name, email, or company
- **Sort** by name, username, or email
- **Detail modal** — click any card to see full profile (address, company, contact)
- **Data normalization** — DummyJSON's shape differs from JSONPlaceholder; the app maps it to a consistent internal shape

## Concepts Demonstrated

| Concept | Where Used |
|---|---|
| useMemo | `App.jsx` — search + sort only recalculates when inputs change |
| Data normalization | `App.jsx` — maps raw API response to a predictable shape |
| Modal pattern | `UserModal.jsx` — click outside to close, stop propagation |
| Derived state | `displayed` is derived from `users + search + sortBy`, never stored separately |
| useEffect data fetch | Single fetch on mount, transforms and stores result |

## API Used

**DummyJSON** — `https://dummyjson.com/users?limit=100`
- Returns 100 realistic users with name, email, company, address
- No API key needed

## How to Run

```bash
npm install
npm run dev
```
