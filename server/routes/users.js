const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const User = require('../models/User');
const SavedRecipe = require('../models/SavedRecipe');

// @route   GET /api/users/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        preferences: user.preferences
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, email } = req.body;
    
    const user = await User.findById(req.user.id);
    
    if (name) user.name = name;
    if (email) user.email = email;
    
    await user.save();

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   PUT /api/users/preferences
// @desc    Update dietary preferences
// @access  Private
router.put('/preferences', protect, async (req, res) => {
  try {
    const { diet, intolerances, cuisines, targetCalories } = req.body;
    
    const user = await User.findById(req.user.id);
    
    if (diet) user.preferences.diet = diet;
    if (intolerances) user.preferences.intolerances = intolerances;
    if (cuisines) user.preferences.cuisines = cuisines;
    if (targetCalories) user.preferences.targetCalories = targetCalories;
    
    await user.save();

    res.json({
      success: true,
      preferences: user.preferences
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   POST /api/users/favorites
// @desc    Save recipe to favorites
// @access  Private
router.post('/favorites', protect, async (req, res) => {
  try {
    const { recipeId, title, image, readyInMinutes, servings } = req.body;

    const savedRecipe = await SavedRecipe.create({
      userId: req.user.id,
      recipeId,
      title,
      image,
      readyInMinutes,
      servings
    });

    res.status(201).json({
      success: true,
      favorite: savedRecipe
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: { message: 'Recipe already saved' }
      });
    }
    res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   GET /api/users/favorites
// @desc    Get user's saved recipes
// @access  Private
router.get('/favorites', protect, async (req, res) => {
  try {
    const favorites = await SavedRecipe.find({ userId: req.user.id }).sort({ savedAt: -1 });

    res.json({
      success: true,
      favorites
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   DELETE /api/users/favorites/:recipeId
// @desc    Remove recipe from favorites
// @access  Private
router.delete('/favorites/:recipeId', protect, async (req, res) => {
  try {
    await SavedRecipe.findOneAndDelete({
      userId: req.user.id,
      recipeId: req.params.recipeId
    });

    res.json({
      success: true,
      message: 'Recipe removed from favorites'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
});

module.exports = router;
