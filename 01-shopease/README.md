# ShopEase — E-Commerce Product Store

A fully functional e-commerce frontend built with **React + Vite**.

## What I Built

- **Product listing** with a responsive grid layout — fetches 30 real products from DummyJSON API
- **Search** — filters products by keyword via API call
- **Category filter** — fetches all categories dynamically and filters products
- **Product detail page** — separate route with image gallery (click thumbnails to switch), rating, stock info
- **Shopping cart** with add/remove/quantity controls and order summary
- **Cart badge** in navbar shows live item count
- **Context API + useReducer** for global cart state (industry-standard state management pattern)
- **Custom hook** (`useProducts`) to keep data-fetching logic out of components
- **CSS Modules** — scoped styles per component, no class name conflicts

## Concepts Demonstrated

| Concept | Where Used |
|---|---|
| React Context API | `CartContext.jsx` — global cart state |
| useReducer | Cart actions (add/remove/update qty) |
| Custom Hooks | `useProducts.js`, `useCategories` |
| React Router v6 | Home → Product Detail → Cart navigation |
| useEffect + fetch | API calls with loading/error states |
| CSS Modules | Every component has `.module.css` |

## API Used

**DummyJSON** — `https://dummyjson.com/products`
- No API key needed
- Returns products with images, prices, ratings, categories

## How to Run

```bash
npm install
npm run dev
```
