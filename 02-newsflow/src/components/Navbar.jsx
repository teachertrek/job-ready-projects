import { Link, NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>📰 NewsFlow</Link>
      <div className={styles.links}>
        <NavLink to="/" end className={({ isActive }) => isActive ? styles.active : ''}>Posts</NavLink>
        <NavLink to="/users" className={({ isActive }) => isActive ? styles.active : ''}>Authors</NavLink>
      </div>
    </nav>
  )
}
