const keywordCategories = {
  groceries: ['grocery', 'groceries', 'supermarket', 'food', 'meal', 'restaurant'],
  utilities: ['electric', 'water', 'gas', 'internet', 'phone', 'utility', 'utility bill'],
  transport: ['uber', 'taxi', 'bus', 'train', 'transport', 'drive', 'ride'],
  entertainment: ['movie', 'netflix', 'spotify', 'concert', 'game', 'entertainment'],
  health: ['doctor', 'medicine', 'pharmacy', 'health', 'hospital'],
  salary: ['salary', 'payroll', 'income', 'bonus'],
};

function categorizeTransaction(description = '') {
  const normalized = (description || '').toLowerCase();
  for (const [category, keywords] of Object.entries(keywordCategories)) {
    if (keywords.some((keyword) => normalized.includes(keyword))) {
      return category;
    }
  }
  return 'other';
}

function suggestSavingTip(summary) {
  if (summary.totalexpense === 0) {
    return 'Great job! No expenses recorded so far. Keep tracking your income and expenses.';
  }
  const ratio = summary.totalexpense / (summary.totalincome || 1);
  if (ratio >= 0.8) {
    return 'Your expenses are very high compared to income. Try reducing discretionary spending this month.';
  }
  if (ratio >= 0.5) {
    return 'Your savings rate is moderate. Consider setting a stronger budget or reviewing recurring costs.';
  }
  return 'Your spending is healthy. Keep monitoring your budget and build a small emergency fund.';
}

module.exports = { categorizeTransaction, suggestSavingTip };
