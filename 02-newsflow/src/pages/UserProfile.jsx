import { useParams, Link, useNavigate } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import styles from './UserProfile.module.css'

export default function UserProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: user, loading: userLoading } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`)
  const { data: posts, loading: postsLoading } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}/posts`)

  if (userLoading) return <p className={styles.status}>Loading...</p>
  if (!user) return <p className={styles.status}>User not found.</p>

  return (
    <div className={styles.page}>
      <button onClick={() => navigate(-1)} className={styles.back}>← Back</button>

      <div className={styles.profile}>
        <div className={styles.avatar}>{user.name[0]}</div>
        <div className={styles.info}>
          <h1>{user.name}</h1>
          <p>@{user.username}</p>
          <p>{user.email} · {user.phone}</p>
          <p>{user.company.name} — {user.company.catchPhrase}</p>
          <p>📍 {user.address.city}, {user.address.zipcode}</p>
        </div>
      </div>

      <h2 className={styles.postsHeading}>Posts by {user.name}</h2>
      {postsLoading && <p className={styles.status}>Loading posts...</p>}
      <div className={styles.posts}>
        {posts?.map(post => (
          <Link to={`/post/${post.id}`} key={post.id} className={styles.postCard}>
            <h3>{post.title}</h3>
            <p>{post.body.substring(0, 80)}...</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
