import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const { addItem } = useCart()

  return (
    <div className={styles.card}>
      <Link to={`/product/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} className={styles.img} />
      </Link>
      <div className={styles.body}>
        <p className={styles.category}>{product.category}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className={styles.title}>{product.title}</h3>
        </Link>
        <div className={styles.footer}>
          <span className={styles.price}>${product.price}</span>
          <span className={styles.rating}>⭐ {product.rating}</span>
        </div>
        <button className={styles.btn} onClick={() => addItem(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  )
}
