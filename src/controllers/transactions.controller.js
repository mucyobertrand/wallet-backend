import Transaction from "../models/transactions.model.js";

export const createTransaction = async (req, res) => {
    try {
        const { amount, type, description, category, userId } = req.body;
        if (!amount || !type || !description || !category || !userId) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const transaction = new Transaction({ amount, type, description, category, userId });
        await transaction.save();
        res.status(201).json({ transaction, message: "Transaction created successfully" });
    } catch (error) {
        console.error("Transaction creation error:", error);
        res.status(500).json({ error: error.message, message: "Failed to create transaction" });
    }
};

export const getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find();
        res.status(200).json({ transactions });
    } catch (error) {
        console.error("Transaction retrieval error:", error);
        res.status(500).json({ error: error.message, message: "Failed to retrieve transactions" });
    }
};

export const getTransactionById = async (req, res) => {
    try {
        const { id } = req.params;
        const transaction = await Transaction.findById(id);
        if (!transaction) {
            return res.status(404).json({ message: "Transaction not found" });
        }
        res.status(200).json({ transaction });
    } catch (error) {
        console.error("Transaction retrieval error:", error);
        res.status(500).json({ error: error.message, message: "Failed to retrieve transaction" });
    }
};

export const updateTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const { amount, type, description, category, userId } = req.body;
        const transaction = await Transaction.findByIdAndUpdate(id, { amount, type, description, category, userId }, { new: true });
        if (!transaction) {
            return res.status(404).json({ message: "Transaction not found" });
        }
        res.status(200).json({ transaction });
    } catch (error) {
        console.error("Transaction update error:", error);
        res.status(500).json({ error: error.message, message: "Failed to update transaction" });
    }
};

export const deleteTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const transaction = await Transaction.findByIdAndDelete(id);
        if (!transaction) {
            return res.status(404).json({ message: "Transaction not found" });
        }
        res.status(200).json({ transaction });
    } catch (error) {
        console.error("Transaction deletion error:", error);
        res.status(500).json({ error: error.message, message: "Failed to delete transaction" });
    }
};

export const getTransactionsByUserId = async (req, res) => {
    try {
        const { userId } = req.params;
        const transactions = await Transaction.find({ userId });
        res.status(200).json({ transactions });
    } catch (error) {
        console.error("Transaction retrieval error:", error);
        res.status(500).json({ error: error.message, message: "Failed to retrieve transactions" });
    }
};

export const getTransactionsSummary = async (req, res) => {
    try {
        const { userId } = req.params;
        const transactions = await Transaction.find({ userId });
        const summary = {
            totalIncome: transactions.filter(t => t.type === "income").reduce((acc, t) => acc + t.amount, 0),
            totalExpense: transactions.filter(t => t.type === "expense").reduce((acc, t) => acc + t.amount, 0),
            totalBalance: transactions.reduce((acc, t) => acc + t.amount, 0)
        };
        res.status(200).json({ summary });
    } catch (error) {
        console.error("Transaction summary error:", error);
        res.status(500).json({ error: error.message, message: "Failed to retrieve transaction summary" });
    }
};