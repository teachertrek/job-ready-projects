import { useState } from 'react'
import { useRecipes } from './hooks/useRecipes'
import { useFavorites } from './hooks/useFavorites'
import RecipeCard from './components/RecipeCard'
import RecipeModal from './components/RecipeModal'
import styles from './App.module.css'

const CUISINES = ['All', 'Italian', 'Asian', 'American', 'Mexican', 'Indian', 'Mediterranean']
const MEAL_TYPES = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert']

export default function App() {
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [cuisine, setCuisine] = useState('All')
  const [mealType, setMealType] = useState('All')
  const [showFavs, setShowFavs] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  const { recipes, loading } = useRecipes(searchQuery)
  const { favorites, toggle, isFav } = useFavorites()

  // Client-side filter by cuisine and mealType after API fetch
  const filtered = recipes.filter(r => {
    const matchCuisine = cuisine === 'All' || r.cuisine === cuisine
    const matchMeal = mealType === 'All' || r.mealType?.includes(mealType)
    const matchFav = !showFavs || isFav(r.id)
    return matchCuisine && matchMeal && matchFav
  })

  function handleSearch(e) {
    e.preventDefault()
    setSearchQuery(searchInput)
    setCuisine('All')
    setMealType('All')
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <h1>🍳 RecipeApp</h1>
          <p>Discover delicious recipes</p>
        </div>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            placeholder="Search recipes..."
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchBtn}>Search</button>
        </form>
        <button
          className={`${styles.favToggle} ${showFavs ? styles.favActive : ''}`}
          onClick={() => setShowFavs(f => !f)}
        >
          ❤️ Favorites ({favorites.length})
        </button>
      </header>

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <span>Cuisine:</span>
          {CUISINES.map(c => (
            <button
              key={c}
              onClick={() => setCuisine(c)}
              className={`${styles.filterBtn} ${cuisine === c ? styles.active : ''}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className={styles.filterGroup}>
          <span>Meal:</span>
          {MEAL_TYPES.map(m => (
            <button
              key={m}
              onClick={() => setMealType(m)}
              className={`${styles.filterBtn} ${mealType === m ? styles.active : ''}`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {loading && <p className={styles.status}>Loading recipes...</p>}

      <p className={styles.count}>{filtered.length} recipes found</p>

      <div className={styles.grid}>
        {filtered.map(r => (
          <RecipeCard
            key={r.id}
            recipe={r}
            isFav={isFav(r.id)}
            onFav={toggle}
            onClick={r => setSelectedId(r.id)}
          />
        ))}
      </div>

      {!loading && filtered.length === 0 && (
        <p className={styles.status}>No recipes found. Try a different filter.</p>
      )}

      {selectedId && (
        <RecipeModal
          recipeId={selectedId}
          isFav={isFav(selectedId)}
          onFav={toggle}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  )
}
