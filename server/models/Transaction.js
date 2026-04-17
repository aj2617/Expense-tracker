const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true, default: Date.now },
  amount: { type: Number, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Food', 'Transport', 'Shopping', 'Bills', 'Healthcare', 'Entertainment', 'Other', 'Salary', 'Investment']
  },
  type: { type: String, enum: ['personal', 'business'], required: true },
  isIncome: { type: Boolean, default: false },
  paymentMethod: { type: String, enum: ['Cash', 'Card', 'UPI', 'Bank Transfer'], required: true },
  description: { type: String },
  receiptUrl: { type: String },
  tags: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', transactionSchema);
