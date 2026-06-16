const transactionservice = require('../services/transactionService');

class transactioncontroller {
  static async getalltransactions(req, res, next) {
    try {
      const transactions = await transactionservice.getalltransactions({ userId: req.user.id });
      res.status(200).json(transactions);
    } catch (error) {
      next(error);
    }
  }

  static async createtransaction(req, res, next) {
    try {
      const transaction = await transactionservice.createtransaction({ ...req.body, userId: req.user.id });
      res.status(201).json(transaction);
    } catch (error) {
      next(error);
    }
  }

  static async gettransactionbysummary(req, res, next) {
    try {
      const summary = await transactionservice.gettransactionbysummary(req.user.id);
      res.status(200).json(summary);
    } catch (error) {
      next(error);
    }
  }

  static async gettransactionbyid(req, res, next) {
    try {
      const { id } = req.params;
      const transaction = await transactionservice.gettransactionbyid(id, req.user.id);
      if (!transaction) {
        return res.status(404).json({ error: 'Transaction not found' });
      }
      res.status(200).json(transaction);
    } catch (error) {
      next(error);
    }
  }

  static async updateTransaction(req, res, next) {
    try {
      const { id } = req.params;
      const updatedTransaction = await transactionservice.updateTransaction(id, req.body, req.user.id);
      res.status(200).json(updatedTransaction);
    } catch (error) {
      next(error);
    }
  }

  static async deleteTransaction(req, res, next) {
    try {
      const { id } = req.params;
      await transactionservice.deleteTransaction(id, req.user.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

module.exports = transactioncontroller;