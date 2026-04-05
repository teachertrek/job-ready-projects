import { useState, useEffect } from 'react'

const KEY = 'recipe_favorites'

// Custom hook that syncs favorites list to localStorage
export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(favorites))
  }, [favorites])

  const toggle = (id) =>
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )

  const isFav = (id) => favorites.includes(id)

  return { favorites, toggle, isFav }
}
