const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// @route   POST /api/ai/categorize
// @desc    Get category suggestion from description
router.post('/categorize', auth, async (req, res) => {
  const { description } = req.body;
  
  // Mock AI response logic
  // In production, this would call Claude API
  let category = 'Other';
  const desc = description.toLowerCase();
  
  if (desc.includes('food') || desc.includes('restaurant') || desc.includes('pizza')) category = 'Food';
  else if (desc.includes('uber') || desc.includes('fuel') || desc.includes('gas')) category = 'Transport';
  else if (desc.includes('amazon') || desc.includes('shop') || desc.includes('store')) category = 'Shopping';
  else if (desc.includes('rent') || desc.includes('electric') || desc.includes('wifi')) category = 'Bills';

  res.json({ category, insight: `Based on your description "${description}", this looks like a ${category} expense.` });
});

// @route   GET /api/ai/insights
// @desc    Get financial recommendations
router.get('/insights', auth, async (req, res) => {
  res.json({
    recommendations: [
      "You've spent 20% more on Food this month than average. Consider meal prepping.",
      "Your savings goal 'New Car' needs $500/mo to stay on track. You're currently at $300/mo.",
      "Good job! Your business utilities are down by 15% vs last month."
    ]
  });
});

module.exports = router;
