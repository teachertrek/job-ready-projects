import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import styles from './Cart.module.css'

export default function Cart() {
  const { cart, removeItem, updateQty, clearCart, totalPrice } = useCart()

  if (cart.length === 0) {
    return (
      <div className={styles.empty}>
        <h2>Your cart is empty</h2>
        <Link to="/" className={styles.shopBtn}>Continue Shopping</Link>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <h1>Shopping Cart</h1>
      <div className={styles.layout}>
        <div className={styles.items}>
          {cart.map(item => (
            <div key={item.id} className={styles.item}>
              <img src={item.thumbnail} alt={item.title} className={styles.img} />
              <div className={styles.details}>
                <p className={styles.name}>{item.title}</p>
                <p className={styles.price}>${item.price} each</p>
              </div>
              <div className={styles.controls}>
                <button onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}>−</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
              </div>
              <p className={styles.subtotal}>${(item.price * item.qty).toFixed(2)}</p>
              <button onClick={() => removeItem(item.id)} className={styles.remove}>✕</button>
            </div>
          ))}
        </div>

        <div className={styles.summary}>
          <h2>Order Summary</h2>
          <div className={styles.row}>
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className={styles.row}>
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className={`${styles.row} ${styles.total}`}>
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button className={styles.checkout}>Proceed to Checkout</button>
          <button onClick={clearCart} className={styles.clear}>Clear Cart</button>
        </div>
      </div>
    </div>
  )
}
