import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import styles from './ProductDetail.module.css'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImg, setActiveImg] = useState(0)

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(r => r.json())
      .then(data => { setProduct(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) return <p className={styles.status}>Loading...</p>
  if (!product) return <p className={styles.status}>Product not found.</p>

  const images = product.images?.length ? product.images : [product.thumbnail]

  return (
    <div className={styles.page}>
      <button onClick={() => navigate(-1)} className={styles.back}>← Back</button>
      <div className={styles.container}>
        <div className={styles.gallery}>
          <img src={images[activeImg]} alt={product.title} className={styles.mainImg} />
          <div className={styles.thumbs}>
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                className={`${styles.thumb} ${i === activeImg ? styles.activeThumb : ''}`}
                onClick={() => setActiveImg(i)}
              />
            ))}
          </div>
        </div>

        <div className={styles.info}>
          <p className={styles.category}>{product.category}</p>
          <h1 className={styles.title}>{product.title}</h1>
          <p className={styles.description}>{product.description}</p>

          <div className={styles.meta}>
            <span>⭐ {product.rating} rating</span>
            <span>📦 {product.stock} in stock</span>
            <span className={styles.discount}>{product.discountPercentage}% OFF</span>
          </div>

          <div className={styles.priceRow}>
            <span className={styles.price}>${product.price}</span>
          </div>

          <button className={styles.addBtn} onClick={() => addItem(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
