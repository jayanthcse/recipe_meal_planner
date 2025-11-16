const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const MealPlan = require('../models/MealPlan');
const spoonacularService = require('../services/spoonacularService');

// @route   POST /api/mealplans/generate
// @desc    Generate meal plan
// @access  Private
router.post('/generate', protect, async (req, res) => {
  try {
    const { timeFrame, targetCalories, diet } = req.body;

    const mealPlan = await spoonacularService.generateMealPlan(timeFrame, targetCalories, diet);

    res.json({
      success: true,
      data: mealPlan
    });
  } catch (error) {
    res.status(502).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   POST /api/mealplans
// @desc    Save meal plan
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { name, meals, startDate, endDate, totalCalories } = req.body;

    const mealPlan = await MealPlan.create({
      userId: req.user.id,
      name,
      meals,
      startDate,
      endDate,
      totalCalories
    });

    res.status(201).json({
      success: true,
      mealPlan
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   GET /api/mealplans
// @desc    Get user's meal plans
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const mealPlans = await MealPlan.find({ userId: req.user.id }).sort({ createdAt: -1 });

    res.json({
      success: true,
      mealPlans
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   GET /api/mealplans/:id
// @desc    Get specific meal plan
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const mealPlan = await MealPlan.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!mealPlan) {
      return res.status(404).json({
        success: false,
        error: { message: 'Meal plan not found' }
      });
    }

    res.json({
      success: true,
      mealPlan
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   DELETE /api/mealplans/:id
// @desc    Delete meal plan
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const mealPlan = await MealPlan.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!mealPlan) {
      return res.status(404).json({
        success: false,
        error: { message: 'Meal plan not found' }
      });
    }

    res.json({
      success: true,
      message: 'Meal plan deleted'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
});

module.exports = router;
