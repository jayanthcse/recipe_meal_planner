const axios = require('axios');

const API_KEY = process.env.SPOONACULAR_API_KEY;
const BASE_URL = 'https://api.spoonacular.com';

const spoonacularAPI = axios.create({
  baseURL: BASE_URL,
  params: {
    apiKey: API_KEY
  }
});

// Search recipes with filters
const searchRecipes = async (query, filters = {}) => {
  try {
    const response = await spoonacularAPI.get('/recipes/complexSearch', {
      params: {
        query,
        cuisine: filters.cuisine,
        diet: filters.diet,
        intolerances: filters.intolerances,
        includeIngredients: filters.ingredients,
        type: filters.type,
        number: filters.number || 12,
        offset: filters.offset || 0,
        addRecipeInformation: true,
        fillIngredients: true
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to search recipes');
  }
};

// Get recipe information by ID
const getRecipeInformation = async (id) => {
  try {
    const response = await spoonacularAPI.get(`/recipes/${id}/information`, {
      params: {
        includeNutrition: true
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to get recipe information');
  }
};

// Get ingredient autocomplete
const getIngredientAutocomplete = async (query, number = 10) => {
  try {
    const response = await spoonacularAPI.get('/food/ingredients/autocomplete', {
      params: {
        query,
        number,
        metaInformation: true
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to get ingredient suggestions');
  }
};

// Generate meal plan
const generateMealPlan = async (timeFrame = 'week', targetCalories, diet) => {
  try {
    const response = await spoonacularAPI.get('/mealplanner/generate', {
      params: {
        timeFrame,
        targetCalories,
        diet
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to generate meal plan');
  }
};

// Analyze recipe from URL or text
const analyzeRecipe = async (data) => {
  try {
    const response = await spoonacularAPI.post('/recipes/analyze', data, {
      params: {
        includeNutrition: true
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to analyze recipe');
  }
};

// Search ingredients
const searchIngredients = async (query, number = 10) => {
  try {
    const response = await spoonacularAPI.get('/food/ingredients/search', {
      params: {
        query,
        number,
        metaInformation: true
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to search ingredients');
  }
};

// Get ingredient information
const getIngredientInfo = async (id, amount, unit) => {
  try {
    const response = await spoonacularAPI.get(`/food/ingredients/${id}/information`, {
      params: {
        amount,
        unit
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to get ingredient info');
  }
};

// Get similar recipes
const getSimilarRecipes = async (id, number = 4) => {
  try {
    const response = await spoonacularAPI.get(`/recipes/${id}/similar`, {
      params: {
        number
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to get similar recipes');
  }
};

// Get random recipes
const getRandomRecipes = async (number = 10, tags) => {
  try {
    const response = await spoonacularAPI.get('/recipes/random', {
      params: {
        number,
        tags
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to get random recipes');
  }
};

module.exports = {
  searchRecipes,
  getRecipeInformation,
  getIngredientAutocomplete,
  generateMealPlan,
  analyzeRecipe,
  searchIngredients,
  getIngredientInfo,
  getSimilarRecipes,
  getRandomRecipes
};
