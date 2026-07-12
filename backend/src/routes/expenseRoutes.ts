import { Router } from "express";
import { authenticate } from "../middleware/authenticate";
import {
  createExpenseController,
  deleteExpenseController,
  getExpenseController,
  listExpensesController,
  updateExpenseController,
} from "../controllers/expenseController";

export const expenseRouter = Router();

expenseRouter.use(authenticate);
expenseRouter.post("/", createExpenseController);
expenseRouter.get("/", listExpensesController);
expenseRouter.get("/:id", getExpenseController);
expenseRouter.put("/:id", updateExpenseController);
expenseRouter.delete("/:id", deleteExpenseController);
