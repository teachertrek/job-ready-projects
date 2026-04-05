# RecipeApp — Recipe Finder

A recipe discovery app built with **React + Vite**.

## What I Built

- **Recipe grid** fetching 30 recipes from DummyJSON API
- **Search** — API-level search by recipe name
- **Cuisine filter** (Italian, Asian, American, etc.) — client-side after API fetch
- **Meal type filter** (Breakfast, Lunch, Dinner, etc.) — client-side
- **Favorites** — heart button on every card, persisted to localStorage
- **Favorites view** — toggle to show only saved recipes
- **Recipe detail modal** — fetches full recipe (ingredients + step-by-step instructions) on click

## Concepts Demonstrated

| Concept | Where Used |
|---|---|
| Two custom hooks | `useRecipes` (API fetch) + `useFavorites` (localStorage) |
| Lazy state initializer | `useFavorites` reads localStorage only once on mount |
| API search vs client filter | Search hits API; cuisine/meal filters are client-side |
| Conditional modal fetch | `useRecipe(id)` only runs when a recipe is selected |
| stopPropagation | Favorite button click doesn't open the modal |
| Responsive CSS Grid | Cards reflow automatically at all screen sizes |

## API Used

**DummyJSON** — `https://dummyjson.com/recipes`
- Returns recipes with image, ingredients, instructions, tags, nutrition
- Search endpoint: `/recipes/search?q=...`
- Single recipe: `/recipes/:id`
- No API key needed

## How to Run

```bash
npm install
npm run dev
```
