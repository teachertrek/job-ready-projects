import { Link } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import styles from './Authors.module.css'

export default function Authors() {
  const { data: users, loading } = useFetch('https://jsonplaceholder.typicode.com/users')

  if (loading) return <p className={styles.status}>Loading authors...</p>

  return (
    <div className={styles.page}>
      <h1>Authors</h1>
      <div className={styles.grid}>
        {users?.map(user => (
          <Link to={`/user/${user.id}`} key={user.id} className={styles.card}>
            <div className={styles.avatar}>{user.name[0]}</div>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p className={styles.company}>{user.company.name}</p>
            <span className={styles.posts}>View Posts →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
