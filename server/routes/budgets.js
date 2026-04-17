const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Budget = require('../models/Budget');

// @route   GET /api/budgets
// @desc    Get current month's budget
router.get('/', auth, async (req, res) => {
  const month = req.query.month || new Date().toISOString().slice(0, 7); // YYYY-MM
  try {
    let budget = await Budget.findOne({ userId: req.user.userId, month });
    if (!budget) {
      // Create empty budget for the month if it doesn't exist
      budget = new Budget({ userId: req.user.userId, month, categories: {} });
      await budget.save();
    }
    res.json(budget);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/budgets
// @desc    Update or create budget
router.post('/', auth, async (req, res) => {
  const { month, categories } = req.body;
  try {
    let budget = await Budget.findOne({ userId: req.user.userId, month });
    if (budget) {
      budget.categories = categories;
      await budget.save();
    } else {
      budget = new Budget({ userId: req.user.userId, month, categories });
      await budget.save();
    }
    res.json(budget);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
