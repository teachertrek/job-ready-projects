import { useState, useEffect } from 'react'

// Custom hook — reusable logic for fetching products from DummyJSON API
export function useProducts(category = '', search = '') {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    let url = 'https://dummyjson.com/products?limit=30'
    if (search) {
      url = `https://dummyjson.com/products/search?q=${search}&limit=30`
    } else if (category) {
      url = `https://dummyjson.com/products/category/${category}?limit=30`
    }

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setProducts(data.products || [])
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [category, search])

  return { products, loading, error }
}

export function useCategories() {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetch('https://dummyjson.com/products/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(() => setCategories([]))
  }, [])

  return categories
}
