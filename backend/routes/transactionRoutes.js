const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/transactionController');
const { transactionRules, validate } = require('../middleware/validateTransaction');

router.route('/')
  .get(ctrl.getTransactions)
  .post(transactionRules, validate, ctrl.createTransaction);

router.route('/:id')
  .get(ctrl.getTransaction)
  .put(transactionRules, validate, ctrl.updateTransaction)
  .delete(ctrl.deleteTransaction);

module.exports = router;
