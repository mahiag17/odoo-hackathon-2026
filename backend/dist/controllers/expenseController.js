"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createExpenseController = createExpenseController;
exports.listExpensesController = listExpensesController;
exports.getExpenseController = getExpenseController;
exports.updateExpenseController = updateExpenseController;
exports.deleteExpenseController = deleteExpenseController;
const expenseService_1 = require("../services/expenseService");
const expenseValidator_1 = require("../validators/expenseValidator");
const baseController_1 = require("./baseController");
async function createExpenseController(req, res, next) {
    try {
        const parsed = expenseValidator_1.createExpenseSchema.parse(req.body);
        const expense = await (0, expenseService_1.createExpense)({
            ...parsed,
            date: new Date(parsed.date),
        });
        return (0, baseController_1.sendCreated)(res, expense, "Expense created successfully");
    }
    catch (error) {
        next(error);
    }
}
async function listExpensesController(req, res, next) {
    try {
        const parsed = expenseValidator_1.expenseQuerySchema.parse(req.query);
        const result = await (0, expenseService_1.listExpenses)({
            page: parsed.page ? Number(parsed.page) : 1,
            limit: parsed.limit ? Number(parsed.limit) : 20,
            vehicleId: parsed.vehicleId,
            category: parsed.category,
            search: parsed.search,
        });
        return (0, baseController_1.sendSuccess)(res, result, "Expenses listed successfully");
    }
    catch (error) {
        next(error);
    }
}
async function getExpenseController(req, res, next) {
    try {
        const expense = await (0, expenseService_1.getExpenseById)(req.params.id);
        if (!expense)
            return (0, baseController_1.sendError)(res, 404, "Expense not found");
        return (0, baseController_1.sendSuccess)(res, expense, "Expense retrieved successfully");
    }
    catch (error) {
        next(error);
    }
}
async function updateExpenseController(req, res, next) {
    try {
        const parsed = expenseValidator_1.updateExpenseSchema.parse(req.body);
        const expense = await (0, expenseService_1.updateExpense)(req.params.id, {
            ...parsed,
            date: parsed.date ? new Date(parsed.date) : undefined,
        });
        return (0, baseController_1.sendSuccess)(res, expense, "Expense updated successfully");
    }
    catch (error) {
        next(error);
    }
}
async function deleteExpenseController(req, res, next) {
    try {
        await (0, expenseService_1.deleteExpense)(req.params.id);
        return (0, baseController_1.sendSuccess)(res, null, "Expense deleted successfully");
    }
    catch (error) {
        next(error);
    }
}
