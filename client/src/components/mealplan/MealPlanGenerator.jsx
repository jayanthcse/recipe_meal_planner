import { useState } from 'react';
import mealPlanService from '../../services/mealPlanService';
import LoadingSpinner from '../common/LoadingSpinner';
import '../../styles/MealPlan.css';

const MealPlanGenerator = () => {
  const [formData, setFormData] = useState({
    timeFrame: 'week',
    targetCalories: 2000,
    diet: ''
  });
  const [mealPlan, setMealPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSaved(false);
    try {
      const data = await mealPlanService.generateMealPlan(
        formData.timeFrame,
        formData.targetCalories,
        formData.diet
      );
      setMealPlan(data.data);
    } catch (error) {
      console.error('Error generating meal plan:', error);
      alert('Failed to generate meal plan');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!mealPlan) return;

    try {
      const meals = [];
      const days = Object.keys(mealPlan.week || mealPlan);
      
      days.forEach(day => {
        const dayMeals = mealPlan.week?.[day]?.meals || mealPlan[day]?.meals || [];
        dayMeals.forEach(meal => {
          meals.push({
            day,
            mealType: 'meal',
            recipeId: meal.id,
            title: meal.title,
            image: meal.image || meal.imageType,
            servings: meal.servings,
            readyInMinutes: meal.readyInMinutes
          });
        });
      });

      await mealPlanService.saveMealPlan({
        name: `Meal Plan - ${new Date().toLocaleDateString()}`,
        meals,
        startDate: new Date(),
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        totalCalories: formData.targetCalories * 7
      });

      setSaved(true);
      alert('Meal plan saved successfully!');
    } catch (error) {
      console.error('Error saving meal plan:', error);
      alert('Failed to save meal plan');
    }
  };

  return (
    <div className="meal-plan-container">
      <div className="meal-plan-header">
        <h1>Generate Meal Plan</h1>
        <p>Create a personalized meal plan based on your preferences</p>
      </div>

      <form onSubmit={handleGenerate} className="meal-plan-form">
        <div className="form-group">
          <label>Time Frame</label>
          <select name="timeFrame" value={formData.timeFrame} onChange={handleChange}>
            <option value="day">1 Day</option>
            <option value="week">1 Week</option>
          </select>
        </div>

        <div className="form-group">
          <label>Target Calories (per day)</label>
          <input
            type="number"
            name="targetCalories"
            value={formData.targetCalories}
            onChange={handleChange}
            min="1200"
            max="4000"
            step="100"
          />
        </div>

        <div className="form-group">
          <label>Diet Type</label>
          <select name="diet" value={formData.diet} onChange={handleChange}>
            <option value="">Any</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="ketogenic">Ketogenic</option>
            <option value="paleo">Paleo</option>
          </select>
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Generating...' : 'Generate Meal Plan'}
        </button>
      </form>

      {loading && <LoadingSpinner />}

      {mealPlan && !loading && (
        <div className="meal-plan-result">
          <div className="meal-plan-actions">
            <button onClick={handleSave} className="btn-primary" disabled={saved}>
              {saved ? 'Saved!' : 'Save Meal Plan'}
            </button>
          </div>

          <div className="meal-plan-grid">
            {Object.keys(mealPlan.week || mealPlan).map((day) => {
              const dayData = mealPlan.week?.[day] || mealPlan[day];
              return (
                <div key={day} className="meal-plan-day">
                  <h3>{day.charAt(0).toUpperCase() + day.slice(1)}</h3>
                  <div className="day-meals">
                    {dayData.meals?.map((meal, index) => (
                      <div key={index} className="meal-item">
                        <img src={`https://spoonacular.com/recipeImages/${meal.id}-312x231.jpg`} alt={meal.title} />
                        <h4>{meal.title}</h4>
                        <p>{meal.readyInMinutes} min • {meal.servings} servings</p>
                      </div>
                    ))}
                  </div>
                  {dayData.nutrients && (
                    <div className="day-nutrition">
                      <p>Calories: {Math.round(dayData.nutrients.calories)}</p>
                      <p>Protein: {Math.round(dayData.nutrients.protein)}g</p>
                      <p>Carbs: {Math.round(dayData.nutrients.carbohydrates)}g</p>
                      <p>Fat: {Math.round(dayData.nutrients.fat)}g</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default MealPlanGenerator;
