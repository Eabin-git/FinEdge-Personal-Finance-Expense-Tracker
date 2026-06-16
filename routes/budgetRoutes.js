const router = require('express').Router();
const BudgetController = require('../controllers/budgetController');
const auth = require('../middleware/auth');
const validator = require('../middleware/validator');

router.post('/budgets', auth.authenticate, validator.validateBudgetPayload, BudgetController.createBudget);
router.get('/budgets', auth.authenticate, BudgetController.getBudget);
router.patch('/budgets/:id', auth.authenticate, validator.validateBudgetUpdate, BudgetController.updateBudget);

module.exports = router;
