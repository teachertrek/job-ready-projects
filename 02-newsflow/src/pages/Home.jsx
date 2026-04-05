import { useState, useMemo } from 'react'
import { useFetch } from '../hooks/useFetch'
import PostCard from '../components/PostCard'
import styles from './Home.module.css'

const PAGE_SIZE = 10

export default function Home() {
  const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  // useMemo — only re-filters when posts or search changes, not every render
  const filtered = useMemo(() => {
    if (!posts) return []
    return posts.filter(p =>
      p.title.includes(search.toLowerCase()) || p.body.includes(search.toLowerCase())
    )
  }, [posts, search])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleSearch(e) {
    setSearch(e.target.value)
    setPage(1)
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Latest Posts</h1>
        <input
          className={styles.search}
          placeholder="Search posts..."
          value={search}
          onChange={handleSearch}
        />
      </header>

      {loading && <p className={styles.status}>Loading posts...</p>}
      {error && <p className={styles.status}>Failed to load: {error}</p>}

      <div className={styles.grid}>
        {paginated.map(post => <PostCard key={post.id} post={post} />)}
      </div>

      {!loading && paginated.length === 0 && (
        <p className={styles.status}>No posts match your search.</p>
      )}

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>← Prev</button>
          <span>Page {page} of {totalPages}</span>
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next →</button>
        </div>
      )}
    </div>
  )
}
