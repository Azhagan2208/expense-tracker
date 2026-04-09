import express from "express";
import {
  addIncome,
  addExpense,
  addTransaction,
  showStatement,
} from "../controllers/transactionController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .get(authMiddleware, showStatement)
  .post(authMiddleware, addTransaction);

router.post("/addIncome", authMiddleware, addIncome);
router.post("/addExpense", authMiddleware, addExpense);

export default router;
