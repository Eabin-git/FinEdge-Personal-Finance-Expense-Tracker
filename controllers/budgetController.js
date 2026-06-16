const BudgetService = require('../services/budgetService');

class BudgetController {
  static async createBudget(req, res, next) {
    try {
      const budget = await BudgetService.createBudget(req.user.id, req.body);
      res.status(201).json(budget);
    } catch (error) {
      next(error);
    }
  }

  static async getBudget(req, res, next) {
    try {
      const budget = await BudgetService.getBudgetForUser(req.user.id);
      res.status(200).json(budget);
    } catch (error) {
      next(error);
    }
  }

  static async updateBudget(req, res, next) {
    try {
      const updatedBudget = await BudgetService.updateBudget(req.params.id, req.user.id, req.body);
      res.status(200).json(updatedBudget);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = BudgetController;
