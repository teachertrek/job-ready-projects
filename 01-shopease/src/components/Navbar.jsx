import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { totalItems } = useCart()

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>🛍️ ShopEase</Link>
      <div className={styles.links}>
        <Link to="/">Home</Link>
        <Link to="/cart" className={styles.cartLink}>
          Cart
          {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
        </Link>
      </div>
    </nav>
  )
}
