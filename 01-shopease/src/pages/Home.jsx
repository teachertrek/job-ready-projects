import { useState } from 'react'
import { useProducts, useCategories } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import styles from './Home.module.css'

export default function Home() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [inputVal, setInputVal] = useState('')

  const { products, loading, error } = useProducts(category, search)
  const categories = useCategories()

  function handleSearch(e) {
    e.preventDefault()
    setCategory('')
    setSearch(inputVal)
  }

  function handleCategory(cat) {
    setSearch('')
    setInputVal('')
    setCategory(cat === category ? '' : cat)
  }

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1>Find What You Love</h1>
        <form onSubmit={handleSearch} className={styles.searchBar}>
          <input
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            placeholder="Search products..."
          />
          <button type="submit">Search</button>
        </form>
      </div>

      <div className={styles.categories}>
        {categories.slice(0, 10).map(cat => (
          <button
            key={cat.slug || cat}
            onClick={() => handleCategory(cat.slug || cat)}
            className={`${styles.catBtn} ${category === (cat.slug || cat) ? styles.active : ''}`}
          >
            {cat.name || cat}
          </button>
        ))}
      </div>

      {loading && <p className={styles.status}>Loading products...</p>}
      {error && <p className={styles.status}>Error: {error}</p>}

      <div className={styles.grid}>
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>

      {!loading && products.length === 0 && (
        <p className={styles.status}>No products found.</p>
      )}
    </div>
  )
}
