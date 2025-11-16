import API from './api';

const recipeService = {
  searchRecipes: async (query, filters = {}) => {
    const params = new URLSearchParams();
    if (query) params.append('query', query);
    if (filters.cuisine) params.append('cuisine', filters.cuisine);
    if (filters.diet) params.append('diet', filters.diet);
    if (filters.intolerances) params.append('intolerances', filters.intolerances);
    if (filters.type) params.append('type', filters.type);
    if (filters.number) params.append('number', filters.number);
    if (filters.offset) params.append('offset', filters.offset);

    const response = await API.get(`/recipes/search?${params.toString()}`);
    return response.data;
  },

  getRecipeById: async (id) => {
    const response = await API.get(`/recipes/${id}`);
    return response.data;
  },

  getRandomRecipes: async (number = 10) => {
    const response = await API.get(`/recipes/random?number=${number}`);
    return response.data;
  },

  getSimilarRecipes: async (id, number = 4) => {
    const response = await API.get(`/recipes/${id}/similar?number=${number}`);
    return response.data;
  },

  saveFavorite: async (recipe) => {
    const response = await API.post('/users/favorites', {
      recipeId: recipe.id,
      title: recipe.title,
      image: recipe.image,
      readyInMinutes: recipe.readyInMinutes,
      servings: recipe.servings
    });
    return response.data;
  },

  getFavorites: async () => {
    const response = await API.get('/users/favorites');
    return response.data;
  },

  removeFavorite: async (recipeId) => {
    const response = await API.delete(`/users/favorites/${recipeId}`);
    return response.data;
  }
};

export default recipeService;
