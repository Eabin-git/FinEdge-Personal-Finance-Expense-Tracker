const { AppError } = require('../middleware/errorHandler');
const transactionModel = require('../models/transactionModel');
const Cache = require('../utils/cache');
const { categorizeTransaction, suggestSavingTip } = require('../utils/aiHelper');

const SUMMARY_CACHE_TTL_MS = 60 * 1000;

class transactionService {
  static async getalltransactions({ userId }) {
    if (userId) {
      return await transactionModel.gettransactionbyuserid(userId);
    }
    return await transactionModel.getAllTransactions();
  }

  static async createtransaction(transactionData) {
    if (transactionData.amount === undefined || !transactionData.type || !transactionData.userId || !transactionData.description) {
      throw new AppError(400, 'userId, amount, type, and description are required');
    }
    if (!['income', 'expense'].includes(transactionData.type)) {
      throw new AppError(400, 'Invalid transaction type: must be income or expense');
    }
    if (Number(transactionData.amount) <= 0) {
      throw new AppError(400, 'Transaction amount must be a positive number');
    }

    const category = transactionData.category || categorizeTransaction(transactionData.description);
    const transaction = await transactionModel.createtransaction({ ...transactionData, category });
    Cache.delete(`summary_${transactionData.userId}`);
    return transaction;
  }

  static async gettransactionbysummary(userId) {
    const cacheKey = `summary_${userId}`;
    const cached = Cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    const transactions = await transactionModel.gettransactionbyuserid(userId);
    const summary = {
      totalincome: 0,
      totalexpense: 0,
      balance: 0,
      transactioncount: transactions.length,
      bydescription: {},
      bymonth: [],
      savingTip: '',
    };

    const monthMap = new Map();

    transactions.forEach((t) => {
      const amount = Number(t.amount) || 0;
      if (t.type === 'income') {
        summary.totalincome += amount;
      } else {
        summary.totalexpense += amount;
      }

      const description = t.description || 'Uncategorized';
      const descEntry = summary.bydescription[description] || {
        total: 0,
        type: t.type,
        percentOfIncome: 0,
        advice: '',
      };
      descEntry.total += amount;
      descEntry.type = t.type;
      summary.bydescription[description] = descEntry;

      const createdAt = new Date(t.createdAt);
      const monthKey = `${createdAt.getFullYear()}-${String(createdAt.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = createdAt.toLocaleString('default', { month: 'long', year: 'numeric' });
      const monthEntry = monthMap.get(monthKey) || {
        month: monthLabel,
        totalIncome: 0,
        totalExpense: 0,
        result: '',
      };

      if (t.type === 'income') {
        monthEntry.totalIncome += amount;
      } else {
        monthEntry.totalExpense += amount;
      }
      monthMap.set(monthKey, monthEntry);
    });

    summary.balance = summary.totalincome - summary.totalexpense;

    Object.keys(summary.bydescription).forEach((description) => {
      const record = summary.bydescription[description];
      const share = summary.totalincome > 0 ? record.total / summary.totalincome : 0;
      record.percentOfIncome = Number((share * 100).toFixed(1));

      if (record.type === 'expense') {
        if (share >= 0.8) {
          record.advice = 'This expense is 80% or more of your income. Reduce it for a stress free life.';
        } else if (share >= 0.5) {
          record.advice = 'This expense is more than or equal to half of your income. Consider reducing the expense a little bit to build a better life.';
        } else if (share >= 0.25) {
          record.advice = 'This expense is more than a quarter of your income. Maintain on this and you will live a peaceful life.';
        } else {
          record.advice = 'This expense is within a manageable range, but keep watching it to stay on budget.';
        }
      } else {
        record.advice = 'This income source is contributing positively to your overall cash flow.';
      }
    });

    summary.bymonth = Array.from(monthMap.entries())
      .sort(([a], [b]) => (a > b ? 1 : a < b ? -1 : 0))
      .map(([, monthEntry]) => {
        monthEntry.result = monthEntry.totalIncome === monthEntry.totalExpense
          ? 'balanced'
          : monthEntry.totalIncome > monthEntry.totalExpense
            ? 'income greater'
            : 'expense greater';
        return monthEntry;
      });

    summary.savingTip = suggestSavingTip(summary);
    Cache.set(cacheKey, summary, SUMMARY_CACHE_TTL_MS);

    return summary;
  }

  static async gettransactionbyid(id, userId) {
    const transaction = await transactionModel.getTransactionById(id);
    if (!transaction || transaction.userId !== userId) {
      return null;
    }
    return transaction;
  }

  static async updateTransaction(id, transactionData, userId) {
    const transaction = await transactionModel.getTransactionById(id);
    if (!transaction || transaction.userId !== userId) {
      throw new AppError(404, 'Transaction not found');
    }
    if (transactionData.amount !== undefined && Number(transactionData.amount) <= 0) {
      throw new AppError(400, 'Transaction amount must be a positive number');
    }
    if (transactionData.type && !['income', 'expense'].includes(transactionData.type)) {
      throw new AppError(400, 'Invalid transaction type: must be income or expense');
    }
    const updated = await transactionModel.updateTransaction(id, transactionData);
    Cache.delete(`summary_${userId}`);
    return updated;
  }

  static async deleteTransaction(id, userId) {
    const transaction = await transactionModel.getTransactionById(id);
    if (!transaction || transaction.userId !== userId) {
      throw new AppError(404, 'Transaction not found');
    }
    await transactionModel.deleteTransaction(id);
    Cache.delete(`summary_${userId}`);
  }
}

module.exports = transactionService;
