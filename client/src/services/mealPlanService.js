import API from './api';

const mealPlanService = {
  generateMealPlan: async (timeFrame, targetCalories, diet) => {
    const response = await API.post('/mealplans/generate', {
      timeFrame,
      targetCalories,
      diet
    });
    return response.data;
  },

  saveMealPlan: async (mealPlanData) => {
    const response = await API.post('/mealplans', mealPlanData);
    return response.data;
  },

  getMealPlans: async () => {
    const response = await API.get('/mealplans');
    return response.data;
  },

  getMealPlanById: async (id) => {
    const response = await API.get(`/mealplans/${id}`);
    return response.data;
  },

  deleteMealPlan: async (id) => {
    const response = await API.delete(`/mealplans/${id}`);
    return response.data;
  }
};

export default mealPlanService;
