import express from "express";
import { createTransaction, getTransactions, getTransactionById, updateTransaction, deleteTransaction, getTransactionsByUserId, getTransactionsSummary } from "../controllers/transactions.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create", verifyToken, createTransaction);
router.get("/", verifyToken, getTransactions);
router.get("/:id", verifyToken, getTransactionById);
router.put("/:id", verifyToken, updateTransaction);
router.delete("/:id", verifyToken, deleteTransaction);
router.get("/:userId", verifyToken, getTransactionsByUserId);
router.get("/summary/:userId", verifyToken, getTransactionsSummary);

export default router;
