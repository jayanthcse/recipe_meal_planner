import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import recipeService from '../services/recipeService';
import RecipeCard from '../components/recipes/RecipeCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import '../styles/Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedRecipes();
  }, []);

  const fetchFeaturedRecipes = async () => {
    try {
      const data = await recipeService.getRandomRecipes(6);
      setFeaturedRecipes(data.data.recipes || []);
    } catch (error) {
      console.error('Error fetching featured recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content">
          <h1>Discover, Plan, and Cook</h1>
          <p>Your personal recipe and meal planning assistant</p>
          {!isAuthenticated && (
            <div className="hero-actions">
              <Link to="/register" className="btn-hero-primary">Get Started Free</Link>
              <Link to="/recipes" className="btn-hero-secondary">Browse Recipes</Link>
            </div>
          )}
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <h2>Why Choose Recipe Planner?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Search Recipes</h3>
              <p>Browse thousands of recipes with advanced filters</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📅</div>
              <h3>Plan Meals</h3>
              <p>Generate personalized weekly meal plans</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">❤️</div>
              <h3>Save Favorites</h3>
              <p>Keep your favorite recipes in one place</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🥗</div>
              <h3>Dietary Preferences</h3>
              <p>Filter by diet type and food intolerances</p>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-recipes">
        <div className="featured-container">
          <h2>Featured Recipes</h2>
          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="recipes-grid">
              {featuredRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
