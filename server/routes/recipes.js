const express = require('express');
const router = express.Router();
const spoonacularService = require('../services/spoonacularService');

// @route   GET /api/recipes/search
// @desc    Search recipes
// @access  Public
router.get('/search', async (req, res) => {
  try {
    const { query, cuisine, diet, intolerances, ingredients, type, number, offset } = req.query;
    
    const results = await spoonacularService.searchRecipes(query, {
      cuisine,
      diet,
      intolerances,
      ingredients,
      type,
      number,
      offset
    });

    res.json({
      success: true,
      data: results
    });
  } catch (error) {
    res.status(502).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   GET /api/recipes/random
// @desc    Get random recipes
// @access  Public
router.get('/random', async (req, res) => {
  try {
    const { number, tags } = req.query;
    const results = await spoonacularService.getRandomRecipes(number, tags);

    res.json({
      success: true,
      data: results
    });
  } catch (error) {
    res.status(502).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   GET /api/recipes/:id
// @desc    Get recipe by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const recipe = await spoonacularService.getRecipeInformation(req.params.id);

    res.json({
      success: true,
      data: recipe
    });
  } catch (error) {
    res.status(502).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   GET /api/recipes/:id/similar
// @desc    Get similar recipes
// @access  Public
router.get('/:id/similar', async (req, res) => {
  try {
    const { number } = req.query;
    const recipes = await spoonacularService.getSimilarRecipes(req.params.id, number);

    res.json({
      success: true,
      data: recipes
    });
  } catch (error) {
    res.status(502).json({
      success: false,
      error: { message: error.message }
    });
  }
});

// @route   POST /api/recipes/analyze
// @desc    Analyze recipe from URL or text
// @access  Public
router.post('/analyze', async (req, res) => {
  try {
    const result = await spoonacularService.analyzeRecipe(req.body);

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(502).json({
      success: false,
      error: { message: error.message }
    });
  }
});

module.exports = router;
