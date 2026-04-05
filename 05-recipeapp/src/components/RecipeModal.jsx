import { useRecipe } from '../hooks/useRecipes'
import styles from './RecipeModal.module.css'

export default function RecipeModal({ recipeId, isFav, onFav, onClose }) {
  const { recipe, loading } = useRecipe(recipeId)

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>✕</button>

        {loading && <p className={styles.status}>Loading recipe...</p>}

        {recipe && (
          <>
            <div className={styles.hero}>
              <img src={recipe.image} alt={recipe.name} />
              <div className={styles.heroInfo}>
                <p className={styles.cuisine}>{recipe.cuisine}</p>
                <h2>{recipe.name}</h2>
                <div className={styles.metaRow}>
                  <span>⏱ Prep: {recipe.prepTimeMinutes}m</span>
                  <span>🔥 Cook: {recipe.cookTimeMinutes}m</span>
                  <span>🍽 {recipe.servings} servings</span>
                  <span>💪 {recipe.difficulty}</span>
                </div>
                <div className={styles.metaRow}>
                  <span>🔥 {recipe.caloriesPerServing} cal/serving</span>
                  <span>⭐ {recipe.rating} ({recipe.reviewCount} reviews)</span>
                </div>
                <button
                  className={`${styles.favBtn} ${isFav ? styles.active : ''}`}
                  onClick={() => onFav(recipe.id)}
                >
                  {isFav ? '❤️ Saved' : '🤍 Save Recipe'}
                </button>
              </div>
            </div>

            <div className={styles.content}>
              <div className={styles.section}>
                <h3>Ingredients</h3>
                <ul>
                  {recipe.ingredients?.map((ing, i) => (
                    <li key={i}>{ing}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.section}>
                <h3>Instructions</h3>
                <ol>
                  {recipe.instructions?.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
