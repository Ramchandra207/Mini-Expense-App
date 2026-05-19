const { body, validationResult } = require('express-validator');

const transactionRules = [
  body('title').trim().notEmpty().withMessage('Title cannot be empty').isLength({ max: 120 }),
  body('amount').isFloat({ gt: 0 }).withMessage('Amount must be a positive number'),
  body('type').isIn(['income', 'expense']).withMessage('Type must be income or expense'),
  body('date').notEmpty().withMessage('Date is required').isISO8601().withMessage('Invalid date'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('status').optional().isIn(['completed', 'pending']),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array().map(e => e.msg) });
  }
  next();
};

module.exports = { transactionRules, validate };
