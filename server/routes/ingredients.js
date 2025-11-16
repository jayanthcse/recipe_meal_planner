const express = require('express');
const router = express.Router();
const spoonacularService = require('../services/spoonacularService');

// @route   GET /api/ingredients/autocomplete
// @desc    Get ingredient autocomplete suggestions
// @access  Public
router.get('/autocomplete', async (req, res) => {
  try {
    const { query, number } = req.query;
    const results = await spoonacularService.getIngredientAutocomplete(query, number);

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

// @route   GET /api/ingredients/search
// @desc    Search ingredients
// @access  Public
router.get('/search', async (req, res) => {
  try {
    const { query, number } = req.query;
    const results = await spoonacularService.searchIngredients(query, number);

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

// @route   GET /api/ingredients/:id
// @desc    Get ingredient information
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const { amount, unit } = req.query;
    const ingredient = await spoonacularService.getIngredientInfo(req.params.id, amount, unit);

    res.json({
      success: true,
      data: ingredient
    });
  } catch (error) {
    res.status(502).json({
      success: false,
      error: { message: error.message }
    });
  }
});

module.exports = router;
