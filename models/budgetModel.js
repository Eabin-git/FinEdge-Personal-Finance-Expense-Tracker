const fs = require('fs').promises;
const path = require('path');
const budgetsFilePath = path.join(__dirname, '../data/budgets.json');

class BudgetModel {
  static async getAllBudgets() {
    const data = await fs.readFile(budgetsFilePath, 'utf-8');
    return JSON.parse(data || '[]');
  }

  static async getBudgetByUserId(userId) {
    const budgets = await this.getAllBudgets();
    return budgets.find((budget) => budget.userId === userId);
  }

  static async getBudgetById(id) {
    const budgets = await this.getAllBudgets();
    return budgets.find((budget) => budget.id === id);
  }

  static async createBudget(budgetData) {
    const budgets = await this.getAllBudgets();
    const newBudget = {
      id: `b${budgets.length + 1}`,
      userId: budgetData.userId,
      monthlyGoal: budgetData.monthlyGoal,
      savingsTarget: budgetData.savingsTarget,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    budgets.push(newBudget);
    await fs.writeFile(budgetsFilePath, JSON.stringify(budgets, null, 2));
    return newBudget;
  }

  static async updateBudget(id, budgetData) {
    const budgets = await this.getAllBudgets();
    const index = budgets.findIndex((budget) => budget.id === id);
    if (index === -1) {
      throw new Error('Budget not found');
    }
    budgets[index] = {
      ...budgets[index],
      ...budgetData,
      updatedAt: new Date().toISOString(),
    };
    await fs.writeFile(budgetsFilePath, JSON.stringify(budgets, null, 2));
    return budgets[index];
  }
}

module.exports = BudgetModel;
