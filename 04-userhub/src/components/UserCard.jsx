import styles from './UserCard.module.css'

// Deterministic avatar color based on user id
const COLORS = ['#4f46e5','#7c3aed','#db2777','#059669','#d97706','#dc2626']
const avatarColor = (id) => COLORS[id % COLORS.length]

export default function UserCard({ user, onClick }) {
  return (
    <div className={styles.card} onClick={() => onClick(user)}>
      <div className={styles.avatar} style={{ background: avatarColor(user.id) }}>
        {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
      </div>
      <h3 className={styles.name}>{user.name}</h3>
      <p className={styles.username}>@{user.username}</p>
      <p className={styles.email}>{user.email}</p>
      <p className={styles.company}>{user.company.name}</p>
      <div className={styles.tags}>
        <span>{user.address.city}</span>
        <span>{user.website}</span>
      </div>
    </div>
  )
}
