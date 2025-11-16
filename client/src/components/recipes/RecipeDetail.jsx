import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FaClock, FaUsers, FaHeart, FaRegHeart } from 'react-icons/fa';
import recipeService from '../../services/recipeService';
import LoadingSpinner from '../common/LoadingSpinner';
import RecipeCard from './RecipeCard';
import '../../styles/RecipeDetail.css';

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [similarRecipes, setSimilarRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    fetchRecipe();
    fetchSimilarRecipes();
  }, [id]);

  const fetchRecipe = async () => {
    try {
      const data = await recipeService.getRecipeById(id);
      setRecipe(data.data);
    } catch (error) {
      console.error('Error fetching recipe:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSimilarRecipes = async () => {
    try {
      const data = await recipeService.getSimilarRecipes(id);
      setSimilarRecipes(data.data || []);
    } catch (error) {
      console.error('Error fetching similar recipes:', error);
    }
  };

  const handleFavoriteClick = async () => {
    try {
      if (favorite) {
        await recipeService.removeFavorite(recipe.id);
        setFavorite(false);
      } else {
        await recipeService.saveFavorite(recipe);
        setFavorite(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!recipe) return <div>Recipe not found</div>;

  return (
    <div className="recipe-detail-container">
      <div className="recipe-hero">
        <img src={recipe.image} alt={recipe.title} />
        <div className="recipe-hero-overlay">
          <h1>{recipe.title}</h1>
          <div className="recipe-meta">
            <span><FaClock /> {recipe.readyInMinutes} minutes</span>
            <span><FaUsers /> {recipe.servings} servings</span>
          </div>
        </div>
      </div>

      <div className="recipe-content">
        <div className="recipe-actions">
          <button onClick={handleFavoriteClick} className="btn-favorite">
            {favorite ? <FaHeart /> : <FaRegHeart />}
            {favorite ? 'Saved' : 'Save Recipe'}
          </button>
        </div>

        <div className="recipe-sections">
          <div className="recipe-main">
            <section className="recipe-section">
              <h2>Ingredients</h2>
              <ul className="ingredients-list">
                {recipe.extendedIngredients?.map((ingredient, index) => (
                  <li key={index}>
                    <input type="checkbox" id={`ingredient-${index}`} />
                    <label htmlFor={`ingredient-${index}`}>{ingredient.original}</label>
                  </li>
                ))}
              </ul>
            </section>

            <section className="recipe-section">
              <h2>Instructions</h2>
              <div className="instructions">
                {recipe.analyzedInstructions?.[0]?.steps?.map((step, index) => (
                  <div key={index} className="instruction-step">
                    <span className="step-number">{step.number}</span>
                    <p>{step.step}</p>
                  </div>
                )) || <p dangerouslySetInnerHTML={{ __html: recipe.instructions }} />}
              </div>
            </section>
          </div>

          <div className="recipe-sidebar">
            <section className="recipe-section">
              <h2>Nutrition</h2>
              <div className="nutrition-info">
                {recipe.nutrition?.nutrients?.slice(0, 4).map((nutrient, index) => (
                  <div key={index} className="nutrition-item">
                    <span className="nutrient-name">{nutrient.name}</span>
                    <span className="nutrient-value">
                      {Math.round(nutrient.amount)}{nutrient.unit}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {similarRecipes.length > 0 && (
          <section className="similar-recipes">
            <h2>Similar Recipes</h2>
            <div className="recipes-grid">
              {similarRecipes.map((similar) => (
                <RecipeCard key={similar.id} recipe={similar} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default RecipeDetail;
