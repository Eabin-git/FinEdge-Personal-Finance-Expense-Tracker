const router = require('express').Router();
const transactionController = require('../controllers/transactionController');
const auth = require('../middleware/auth');
const validator = require('../middleware/validator');

router.get('/transactions', auth.authenticate, transactionController.getalltransactions);
router.post('/transactions', auth.authenticate, validator.validateTransactionPayload, transactionController.createtransaction);
router.get('/transactions/:id', auth.authenticate, transactionController.gettransactionbyid);
router.patch('/transactions/:id', auth.authenticate, validator.validateTransactionUpdate, transactionController.updateTransaction);
router.delete('/transactions/:id', auth.authenticate, transactionController.deleteTransaction);
router.get('/summary', auth.authenticate, transactionController.gettransactionbysummary);

module.exports = router;
