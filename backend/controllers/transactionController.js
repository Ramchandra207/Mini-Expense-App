const Transaction = require('../models/Transaction');

// @desc Create transaction
exports.createTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, date, category, priority, status, description } = req.body;
    
    // Validation
    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required' });
    }
    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than 0' });
    }
    if (!type || !['income', 'expense'].includes(type)) {
      return res.status(400).json({ message: 'Type must be income or expense' });
    }
    if (!date) {
      return res.status(400).json({ message: 'Date is required' });
    }
    if (!category) {
      return res.status(400).json({ message: 'Category is required' });
    }

    const tx = await Transaction.create(req.body);
    res.status(201).json(tx);
  } catch (err) { next(err); }
};

// @desc Get all (with search + filter)
exports.getTransactions = async (req, res, next) => {
  try {
    const { search, type, category, priority, status, startDate, endDate } = req.query;
    const query = {};

    if (type) query.type = type;
    if (category) query.category = category;
    if (priority) query.priority = priority;
    if (status) query.status = status;
    if (search) query.title = { $regex: search, $options: 'i' };
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const transactions = await Transaction.find(query).sort({ date: -1, createdAt: -1 });

    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    res.json({
      count: transactions.length,
      totals: { income: totalIncome, expense: totalExpense, balance: totalIncome - totalExpense },
      data: transactions,
    });
  } catch (err) { next(err); }
};

// @desc Get one
exports.getTransaction = async (req, res, next) => {
  try {
    const tx = await Transaction.findById(req.params.id);
    if (!tx) return res.status(404).json({ message: 'Transaction not found' });
    res.json(tx);
  } catch (err) { next(err); }
};

// @desc Update
exports.updateTransaction = async (req, res, next) => {
  try {
    const tx = await Transaction.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!tx) return res.status(404).json({ message: 'Transaction not found' });
    res.json(tx);
  } catch (err) { next(err); }
};

// @desc Delete
exports.deleteTransaction = async (req, res, next) => {
  try {
    const tx = await Transaction.findByIdAndDelete(req.params.id);
    if (!tx) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ message: 'Transaction deleted', id: req.params.id });
  } catch (err) { next(err); }
};
