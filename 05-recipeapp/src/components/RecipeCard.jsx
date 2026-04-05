import styles from './RecipeCard.module.css'

export default function RecipeCard({ recipe, isFav, onFav, onClick }) {
  const diffColor = { Easy: '#2ecc71', Medium: '#f39c12', Hard: '#e74c3c' }

  return (
    <div className={styles.card} onClick={() => onClick(recipe)}>
      <div className={styles.imgWrap}>
        <img src={recipe.image} alt={recipe.name} className={styles.img} />
        <button
          className={`${styles.favBtn} ${isFav ? styles.favActive : ''}`}
          onClick={e => { e.stopPropagation(); onFav(recipe.id) }}
          title={isFav ? 'Remove favorite' : 'Add to favorites'}
        >
          {isFav ? '❤️' : '🤍'}
        </button>
        <span
          className={styles.diff}
          style={{ background: diffColor[recipe.difficulty] || '#888' }}
        >
          {recipe.difficulty}
        </span>
      </div>
      <div className={styles.body}>
        <p className={styles.cuisine}>{recipe.cuisine} · {recipe.mealType?.join(', ')}</p>
        <h3 className={styles.name}>{recipe.name}</h3>
        <div className={styles.meta}>
          <span>⏱ {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span>
          <span>🍽 {recipe.servings} servings</span>
          <span>🔥 {recipe.caloriesPerServing} cal</span>
        </div>
        <div className={styles.tags}>
          {recipe.tags?.slice(0, 3).map(t => <span key={t}>{t}</span>)}
        </div>
      </div>
    </div>
  )
}
