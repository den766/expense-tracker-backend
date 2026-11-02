import express from "express";
import {
  getExpenses,
  getExpenseById,
  createExpenseController,
  updateExpenseController,
  deleteExpenseController
} from "../controllers/expensesController.js";
import { queryValidationMiddleware } from "../middlewares/queryValidationMiddleware.js";

import { validationMiddleware } from "../middlewares/validationMiddleware.js";
const expenseRouter = express.Router();

expenseRouter.get("/", queryValidationMiddleware, getExpenses);

expenseRouter.get("/:id", getExpenseById);

expenseRouter.post("/", validationMiddleware, createExpenseController);

expenseRouter.put("/:id", validationMiddleware, updateExpenseController);
expenseRouter.delete("/:id", deleteExpenseController);

export default expenseRouter;
