const fs = require('fs').promises;
const path = require('path');
const transactionspath = path.join(__dirname, '../data/transactions.json');//without this path also it was working check on that later

class transactionModel 
{
    static normalizeTransaction(transaction) {
        return {
            id: transaction.id,
            userId: transaction.userId || transaction.user_id || null,
            type: transaction.type,
            category: transaction.category || 'other',
            amount: transaction.amount,
            description: transaction.description || '',
            createdAt: transaction.createdAt || transaction.Date || new Date().toISOString(),
        };
    }

    static async getAllTransactions() {
        try {
            const data = await fs.readFile(transactionspath,'utf-8');
            const transactions = JSON.parse(data || '[]');
            return transactions.map(this.normalizeTransaction);
        }
        catch (error){
            throw error;
        }
    }

    static async getTransactionById(id) {
        const data = await this.getAllTransactions();
        const transaction_id = data.find(t => t.id === id);
        return transaction_id;
    }

    static async gettransactionbyuserid(userId) {
        const data = await this.getAllTransactions();
        const user_transactions = data.filter(t => t.userId === userId);
        return user_transactions;
    }
    
    static async createtransaction(transactionData) {
        const transactions = await this.getAllTransactions();
        const newTransaction = {
            id: `t${transactions.length + 1}`,
            userId: transactionData.userId,
            type: transactionData.type,
            category: transactionData.category || 'other',
            amount: transactionData.amount,
            description: transactionData.description,
            createdAt: new Date().toISOString()
        };
        transactions.push(newTransaction);
        await fs.writeFile(transactionspath, JSON.stringify(transactions, null, 2));
        return newTransaction;
    }

    static async updateTransaction(id, transactionData) {
        const transactions = await this.getAllTransactions();
        const transactionIndex = transactions.findIndex(t => t.id === id);
        if (transactionIndex === -1) {
            throw new Error('Transaction not found');
        }
        transactions[transactionIndex] = { ...transactions[transactionIndex], ...transactionData };
        await fs.writeFile(transactionspath, JSON.stringify(transactions, null, 2));
        return transactions[transactionIndex];
    }

    static async deleteTransaction(id) {
        const transactions = await this.getAllTransactions();
        const transactionIndex = transactions.findIndex(t => t.id === id);
        if (transactionIndex === -1) {
            throw new Error('Transaction not found');
        }
        transactions.splice(transactionIndex, 1);
        await fs.writeFile(transactionspath, JSON.stringify(transactions));
    }

}

module.exports = transactionModel;