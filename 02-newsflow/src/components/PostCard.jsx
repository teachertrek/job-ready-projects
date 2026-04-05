import { Link } from 'react-router-dom'
import styles from './PostCard.module.css'

// Generates a color from user ID — so each author has a consistent avatar color
function avatarColor(id) {
  const colors = ['#e74c3c','#3498db','#2ecc71','#9b59b6','#f39c12','#1abc9c']
  return colors[id % colors.length]
}

export default function PostCard({ post }) {
  return (
    <article className={styles.card}>
      <div className={styles.authorRow}>
        <div className={styles.avatar} style={{ background: avatarColor(post.userId) }}>
          U{post.userId}
        </div>
        <Link to={`/user/${post.userId}`} className={styles.authorLink}>Author {post.userId}</Link>
      </div>
      <Link to={`/post/${post.id}`}>
        <h2 className={styles.title}>{post.title}</h2>
      </Link>
      <p className={styles.body}>{post.body.substring(0, 120)}...</p>
      <div className={styles.footer}>
        <Link to={`/post/${post.id}`} className={styles.readMore}>Read more →</Link>
        <span className={styles.postId}>#{post.id}</span>
      </div>
    </article>
  )
}
