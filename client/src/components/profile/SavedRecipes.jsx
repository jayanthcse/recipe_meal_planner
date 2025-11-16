import { useState, useEffect } from 'react';
import recipeService from '../../services/recipeService';
import RecipeCard from '../recipes/RecipeCard';
import LoadingSpinner from '../common/LoadingSpinner';
import '../../styles/SavedRecipes.css';

const SavedRecipes = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const data = await recipeService.getFavorites();
      setFavorites(data.favorites || []);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="saved-recipes-container">
      <div className="saved-recipes-header">
        <h1>My Saved Recipes</h1>
        <p>Your favorite recipes in one place</p>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <p>You haven't saved any recipes yet.</p>
          <p>Start exploring and save your favorites!</p>
        </div>
      ) : (
        <div className="recipes-grid">
          {favorites.map((favorite) => (
            <RecipeCard
              key={favorite.recipeId}
              recipe={{
                id: favorite.recipeId,
                title: favorite.title,
                image: favorite.image,
                readyInMinutes: favorite.readyInMinutes,
                servings: favorite.servings
              }}
              isFavorite={true}
              onFavoriteChange={fetchFavorites}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedRecipes;
