const { AppError } = require('./errorHandler');
class Validator {
  static validateTransactionPayload(req, res, next) {
    const { amount, type, description, category } = req.body;

    if (amount === undefined || !type || !description) {
      return next(new AppError(400, 'amount, type, and description are required'));
    }

    const parsedAmount = Number(amount);
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      return next(new AppError(400, 'Transaction amount must be a positive number'));
    }

    if (!['income', 'expense'].includes(type)) {
      return next(new AppError(400, 'Invalid transaction type: must be income or expense'));
    }

    if (category && typeof category !== 'string') {
      return next(new AppError(400, 'Category must be a string'));
    }

    next();
  }

  static validateUserRegistration(req, res, next) {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return next(new AppError(400, 'name, email, and password are required'));
    }
    next();
  }

  static validateLoginPayload(req, res, next) {
    const { email, password } = req.body;
    if (!email || !password) {
      return next(new AppError(400, 'email and password are required'));
    }
    next();
  }

  static validateBudgetPayload(req, res, next) {
    const { monthlyGoal, savingsTarget } = req.body;
    if (monthlyGoal === undefined || savingsTarget === undefined) {
      return next(new AppError(400, 'monthlyGoal and savingsTarget are required'));
    }
    if (Number(monthlyGoal) <= 0 || Number(savingsTarget) < 0) {
      return next(new AppError(400, 'monthlyGoal must be positive and savingsTarget must be zero or greater'));
    }
    next();
  }

  static validateBudgetUpdate(req, res, next) {
    const { monthlyGoal, savingsTarget } = req.body;
    if (monthlyGoal === undefined && savingsTarget === undefined) {
      return next(new AppError(400, 'At least one field is required to update the budget'));
    }
    if (monthlyGoal !== undefined && Number(monthlyGoal) <= 0) {
      return next(new AppError(400, 'monthlyGoal must be a positive number'));
    }
    if (savingsTarget !== undefined && Number(savingsTarget) < 0) {
      return next(new AppError(400, 'savingsTarget must be zero or greater'));
    }
    next();
  }

  static validateTransactionUpdate(req, res, next) {
    const { amount, type, category, description } = req.body;

    if (amount === undefined && !type && !category && !description) {
      return next(new AppError(400, 'At least one field is required to update the transaction'));
    }

    if (amount !== undefined) {
      const parsedAmount = Number(amount);
      if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
        return next(new AppError(400, 'Transaction amount must be a positive number'));
      }
    }

    if (type && !['income', 'expense'].includes(type)) {
      return next(new AppError(400, 'Invalid transaction type: must be income or expense'));
    }

    next();
  }
}

module.exports = Validator;
