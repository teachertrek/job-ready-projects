import { useParams, Link, useNavigate } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import styles from './PostDetail.module.css'

export default function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: post, loading: postLoading } = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
  const { data: comments, loading: commentsLoading } = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)

  if (postLoading) return <p className={styles.status}>Loading...</p>
  if (!post) return <p className={styles.status}>Post not found.</p>

  return (
    <div className={styles.page}>
      <button onClick={() => navigate(-1)} className={styles.back}>← Back to Posts</button>

      <article className={styles.article}>
        <p className={styles.meta}>
          By <Link to={`/user/${post.userId}`} className={styles.authorLink}>Author {post.userId}</Link>
          {' · '}Post #{post.id}
        </p>
        <h1 className={styles.title}>{post.title}</h1>
        <p className={styles.body}>{post.body}</p>
        {/* Real apps would have more content — this is lorem ipsum from JSONPlaceholder */}
        <p className={styles.body}>{post.body}</p>
        <p className={styles.body}>{post.body}</p>
      </article>

      <section className={styles.comments}>
        <h2>Comments ({comments?.length || 0})</h2>
        {commentsLoading && <p className={styles.status}>Loading comments...</p>}
        {comments?.map(c => (
          <div key={c.id} className={styles.comment}>
            <div className={styles.commentHeader}>
              <strong>{c.name}</strong>
              <span>{c.email}</span>
            </div>
            <p>{c.body}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
