import { Request, Response, NextFunction } from "express";
import { createExpense, deleteExpense, getExpenseById, listExpenses, updateExpense } from "../services/expenseService";
import { createExpenseSchema, expenseQuerySchema, updateExpenseSchema } from "../validators/expenseValidator";
import { sendCreated, sendError, sendSuccess } from "./baseController";

export async function createExpenseController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createExpenseSchema.parse(req.body);
    const expense = await createExpense({
      ...parsed,
      date: new Date(parsed.date),
    });
    return sendCreated(res, expense, "Expense created successfully");
  } catch (error) {
    next(error);
  }
}

export async function listExpensesController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = expenseQuerySchema.parse(req.query);
    const result = await listExpenses({
      page: parsed.page ? Number(parsed.page) : 1,
      limit: parsed.limit ? Number(parsed.limit) : 20,
      vehicleId: parsed.vehicleId,
      category: parsed.category as any,
      search: parsed.search,
    });
    return sendSuccess(res, result, "Expenses listed successfully");
  } catch (error) {
    next(error);
  }
}

export async function getExpenseController(req: Request, res: Response, next: NextFunction) {
  try {
    const expense = await getExpenseById(req.params.id);
    if (!expense) return sendError(res, 404, "Expense not found");
    return sendSuccess(res, expense, "Expense retrieved successfully");
  } catch (error) {
    next(error);
  }
}

export async function updateExpenseController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateExpenseSchema.parse(req.body);
    const expense = await updateExpense(req.params.id, {
      ...parsed,
      date: parsed.date ? new Date(parsed.date) : undefined,
    });
    return sendSuccess(res, expense, "Expense updated successfully");
  } catch (error) {
    next(error);
  }
}

export async function deleteExpenseController(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteExpense(req.params.id);
    return sendSuccess(res, null, "Expense deleted successfully");
  } catch (error) {
    next(error);
  }
}
