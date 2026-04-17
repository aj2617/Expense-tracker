const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Transaction = require('../models/Transaction');
const multer = require('multer');
const path = require('path');

// Multer setup for receipt uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// @route   GET /api/transactions
// @desc    Get all transactions with filters
router.get('/', auth, async (req, res) => {
  const { startDate, endDate, category, type, search } = req.query;
  const query = { userId: req.user.userId };

  if (startDate && endDate) {
    query.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
  }
  if (category) query.category = category;
  if (type) query.type = type;
  if (search) query.description = { $regex: search, $options: 'i' };

  try {
    const transactions = await Transaction.find(query).sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/transactions
// @desc    Add new transaction
router.post('/', [auth, upload.single('receipt')], async (req, res) => {
  const { date, amount, category, type, paymentMethod, description, isIncome, tags } = req.body;
  
  try {
    const newTransaction = new Transaction({
      userId: req.user.userId,
      date,
      amount,
      category,
      type,
      paymentMethod,
      description,
      isIncome: isIncome === 'true' || isIncome === true,
      receiptUrl: req.file ? `/uploads/${req.file.filename}` : null,
      tags: tags ? tags.split(',') : []
    });

    const transaction = await newTransaction.save();
    res.json(transaction);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/transactions/:id
// @desc    Update transaction
router.put('/:id', auth, async (req, res) => {
  try {
    let transaction = await Transaction.findById(req.params.id);
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    if (transaction.userId.toString() !== req.user.userId) return res.status(401).json({ message: 'Unauthorized' });

    transaction = await Transaction.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json(transaction);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/transactions/:id
// @desc    Delete transaction
router.delete('/:id', auth, async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    if (transaction.userId.toString() !== req.user.userId) return res.status(401).json({ message: 'Unauthorized' });

    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ message: 'Transaction removed' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
