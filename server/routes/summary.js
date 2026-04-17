const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Transaction = require('../models/Transaction');

// @route   GET /api/summary/monthly
// @desc    Get stats for a specific month
router.get('/monthly', auth, async (req, res) => {
  const month = req.query.month || new Date().toISOString().slice(0, 7);
  const start = new Date(month + '-01');
  const end = new Date(start);
  end.setMonth(end.getMonth() + 1);

  try {
    const transactions = await Transaction.find({
      userId: req.user.userId,
      date: { $gte: start, $lt: end }
    });

    const income = transactions.filter(t => t.isIncome).reduce((acc, t) => acc + t.amount, 0);
    const expenses = transactions.filter(t => !t.isIncome).reduce((acc, t) => acc + t.amount, 0);

    const categories = {};
    transactions.filter(t => !t.isIncome).forEach(t => {
      categories[t.category] = (categories[t.category] || 0) + t.amount;
    });

    res.json({
      month,
      totalIncome: income,
      totalExpenses: expenses,
      balance: income - expenses,
      categoryBreakdown: categories,
      transactionCount: transactions.length
    });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/summary/yearly
// @desc    Get stats for a specific year
router.get('/yearly', auth, async (req, res) => {
  const year = req.query.year || new Date().getFullYear().toString();
  const start = new Date(year + '-01-01');
  const end = new Date((Number(year) + 1) + '-01-01');

  try {
    const transactions = await Transaction.find({
      userId: req.user.userId,
      date: { $gte: start, $lt: end }
    });

    const income = transactions.filter(t => t.isIncome).reduce((acc, t) => acc + t.amount, 0);
    const expenses = transactions.filter(t => !t.isIncome).reduce((acc, t) => acc + t.amount, 0);

    res.json({
      year,
      totalIncome: income,
      totalExpenses: expenses,
      balance: income - expenses,
      savingsRate: income > 0 ? ((income - expenses) / income * 100).toFixed(2) : 0
    });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
