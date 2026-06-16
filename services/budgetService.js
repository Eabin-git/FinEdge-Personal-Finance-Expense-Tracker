const { AppError } = require('../middleware/errorHandler');
const BudgetModel = require('../models/budgetModel');

class BudgetService {
  static async createBudget(userId, budgetData) {
    if (budgetData.monthlyGoal === undefined || budgetData.savingsTarget === undefined) {
      throw new AppError(400, 'monthlyGoal and savingsTarget are required');
    }
    if (Number(budgetData.monthlyGoal) <= 0 || Number(budgetData.savingsTarget) < 0) {
      throw new AppError(400, 'Budget values must be positive numbers');
    }
    const existingBudget = await BudgetModel.getBudgetByUserId(userId);
    if (existingBudget) {
      throw new AppError(409, 'Budget already exists for this user');
    }

    return BudgetModel.createBudget({ userId, ...budgetData });
  }

  static async getBudgetForUser(userId) {
    const budget = await BudgetModel.getBudgetByUserId(userId);
    if (!budget) {
      throw new AppError(404, 'Budget not found');
    }
    return budget;
  }

  static async updateBudget(id, userId, updateData) {
    const budget = await BudgetModel.getBudgetById(id);
    if (!budget || budget.userId !== userId) {
      throw new AppError(404, 'Budget not found');
    }
    if (updateData.monthlyGoal !== undefined && Number(updateData.monthlyGoal) <= 0) {
      throw new AppError(400, 'monthlyGoal must be a positive number');
    }
    if (updateData.savingsTarget !== undefined && Number(updateData.savingsTarget) < 0) {
      throw new AppError(400, 'savingsTarget must be zero or positive');
    }
    return BudgetModel.updateBudget(id, updateData);
  }
}

module.exports = BudgetService;
