const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    title:       { type: String, required: [true, 'Title is required'], trim: true, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 500, default: '' },
    amount:      { type: Number, required: [true, 'Amount is required'], min: [0.01, 'Amount must be greater than 0'] },
    type:        { type: String, enum: ['income', 'expense'], required: true },
    date:        { type: Date, required: [true, 'Date is required'], default: Date.now },
    category:    { type: String, required: [true, 'Category is required'], trim: true },
    priority:    { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    status:      { type: String, enum: ['completed', 'pending'], default: 'completed' },
  },
  { timestamps: true }
);

transactionSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Transaction', transactionSchema);
