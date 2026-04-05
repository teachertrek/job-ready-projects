import { useState, useEffect } from 'react'

export function useRecipes(search = '') {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    const url = search
      ? `https://dummyjson.com/recipes/search?q=${encodeURIComponent(search)}&limit=30`
      : 'https://dummyjson.com/recipes?limit=30'

    fetch(url)
      .then(r => r.json())
      .then(data => { setRecipes(data.recipes || []); setLoading(false) })
      .catch(e => { setError(e.message); setLoading(false) })
  }, [search])

  return { recipes, loading, error }
}

export function useRecipe(id) {
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    fetch(`https://dummyjson.com/recipes/${id}`)
      .then(r => r.json())
      .then(data => { setRecipe(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  return { recipe, loading }
}
