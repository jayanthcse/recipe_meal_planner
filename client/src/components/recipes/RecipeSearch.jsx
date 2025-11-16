import { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import recipeService from '../../services/recipeService';
import RecipeCard from './RecipeCard';
import LoadingSpinner from '../common/LoadingSpinner';
import '../../styles/RecipeSearch.css';

const RecipeSearch = () => {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    cuisine: '',
    diet: '',
    type: ''
  });

  const searchRecipes = async () => {
    if (!query.trim()) return;
    
    setLoading(true);
    try {
      const data = await recipeService.searchRecipes(query, filters);
      setRecipes(data.data.results || []);
    } catch (error) {
      console.error('Error searching recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    searchRecipes();
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="recipe-search-container">
      <div className="search-header">
        <h1>Discover Recipes</h1>
        <p>Search thousands of delicious recipes</p>
      </div>

      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-group">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search for recipes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn-primary">Search</button>
        </div>

        <div className="filters">
          <select name="cuisine" value={filters.cuisine} onChange={handleFilterChange}>
            <option value="">All Cuisines</option>
            <option value="italian">Italian</option>
            <option value="mexican">Mexican</option>
            <option value="chinese">Chinese</option>
            <option value="indian">Indian</option>
            <option value="thai">Thai</option>
            <option value="japanese">Japanese</option>
          </select>

          <select name="diet" value={filters.diet} onChange={handleFilterChange}>
            <option value="">All Diets</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="ketogenic">Keto</option>
            <option value="paleo">Paleo</option>
            <option value="gluten free">Gluten Free</option>
          </select>

          <select name="type" value={filters.type} onChange={handleFilterChange}>
            <option value="">All Types</option>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="snack">Snack</option>
            <option value="dessert">Dessert</option>
          </select>
        </div>
      </form>

      {loading && <LoadingSpinner />}

      <div className="recipes-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {!loading && recipes.length === 0 && query && (
        <div className="no-results">
          <p>No recipes found. Try a different search term.</p>
        </div>
      )}
    </div>
  );
};

export default RecipeSearch;
