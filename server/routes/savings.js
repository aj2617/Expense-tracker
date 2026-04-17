const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const SavingsGoal = require('../models/SavingsGoal');

// @route   GET /api/savings
// @desc    Get all savings goals
router.get('/', auth, async (req, res) => {
  try {
    const goals = await SavingsGoal.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(goals);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/savings
// @desc    Add new savings goal
router.post('/', auth, async (req, res) => {
  const { name, targetAmount, deadline, currentAmount } = req.body;
  try {
    const newGoal = new SavingsGoal({
      userId: req.user.userId,
      name,
      targetAmount,
      deadline,
      currentAmount: currentAmount || 0
    });
    const goal = await newGoal.save();
    res.json(goal);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/savings/:id
// @desc    Update savings goal (e.g., add funds)
router.put('/:id', auth, async (req, res) => {
  try {
    let goal = await SavingsGoal.findById(req.params.id);
    if (!goal) return res.status(404).json({ message: 'Goal not found' });
    if (goal.userId.toString() !== req.user.userId) return res.status(401).json({ message: 'Unauthorized' });

    goal = await SavingsGoal.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json(goal);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
