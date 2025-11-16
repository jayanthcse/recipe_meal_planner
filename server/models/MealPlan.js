const mongoose = require('mongoose');

const mealPlanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  meals: [{
    day: {
      type: String,
      required: true
    },
    mealType: {
      type: String,
      enum: ['breakfast', 'lunch', 'dinner', 'snack'],
      required: true
    },
    recipeId: Number,
    title: String,
    image: String,
    servings: Number,
    readyInMinutes: Number,
    nutrition: {
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number
    }
  }],
  totalCalories: Number
}, {
  timestamps: true
});

module.exports = mongoose.model('MealPlan', mealPlanSchema);
