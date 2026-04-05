import styles from './UserModal.module.css'

export default function UserModal({ user, onClose }) {
  if (!user) return null

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>✕</button>

        <div className={styles.top}>
          <div className={styles.bigAvatar}>{user.name.split(' ').map(n => n[0]).join('').slice(0,2)}</div>
          <div>
            <h2>{user.name}</h2>
            <p>@{user.username} · {user.email}</p>
            <p>{user.phone}</p>
          </div>
        </div>

        <div className={styles.grid}>
          <section>
            <h4>Address</h4>
            <p>{user.address.street}, {user.address.suite}</p>
            <p>{user.address.city} — {user.address.zipcode}</p>
          </section>
          <section>
            <h4>Company</h4>
            <p><strong>{user.company.name}</strong></p>
            <p><em>{user.company.catchPhrase}</em></p>
            <p>{user.company.bs}</p>
          </section>
          <section>
            <h4>Website</h4>
            <p>🌐 {user.website}</p>
          </section>
          <section>
            <h4>Location</h4>
            <p>📍 {user.address.geo.lat}, {user.address.geo.lng}</p>
          </section>
        </div>
      </div>
    </div>
  )
}
