import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaClock, FaUsers } from 'react-icons/fa';
import recipeService from '../../services/recipeService';
import '../../styles/RecipeCard.css';

const RecipeCard = ({ recipe, isFavorite = false, onFavoriteChange }) => {
  const [favorite, setFavorite] = useState(isFavorite);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFavoriteClick = async (e) => {
    e.stopPropagation();
    setLoading(true);
    try {
      if (favorite) {
        await recipeService.removeFavorite(recipe.id);
        setFavorite(false);
      } else {
        await recipeService.saveFavorite(recipe);
        setFavorite(true);
      }
      if (onFavoriteChange) onFavoriteChange();
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCardClick = () => {
    navigate(`/recipes/${recipe.id}`);
  };

  return (
    <div className="recipe-card" onClick={handleCardClick}>
      <div className="recipe-card-image">
        <img src={recipe.image} alt={recipe.title} />
        <button 
          className={`favorite-btn ${favorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          disabled={loading}
        >
          {favorite ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>
      
      <div className="recipe-card-content">
        <h3>{recipe.title}</h3>
        
        <div className="recipe-card-meta">
          <span>
            <FaClock /> {recipe.readyInMinutes} min
          </span>
          <span>
            <FaUsers /> {recipe.servings} servings
          </span>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
