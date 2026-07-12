"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createExpense = createExpense;
exports.updateExpense = updateExpense;
exports.getExpenseById = getExpenseById;
exports.deleteExpense = deleteExpense;
exports.listExpenses = listExpenses;
const client_1 = require("../prisma/client");
async function createExpense(payload) {
    const vehicle = await client_1.prisma.vehicle.findUnique({ where: { id: payload.vehicleId } });
    if (!vehicle)
        throw { status: 404, message: "Vehicle not found" };
    return client_1.prisma.expense.create({
        data: {
            vehicleId: payload.vehicleId,
            category: payload.category,
            amount: payload.amount,
            description: payload.description,
            date: payload.date,
        },
    });
}
async function updateExpense(expenseId, payload) {
    return client_1.prisma.expense.update({ where: { id: expenseId }, data: payload });
}
async function getExpenseById(expenseId) {
    return client_1.prisma.expense.findUnique({ where: { id: expenseId }, include: { vehicle: true } });
}
async function deleteExpense(expenseId) {
    return client_1.prisma.expense.delete({ where: { id: expenseId } });
}
async function listExpenses(query) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const filters = {};
    if (query.vehicleId)
        filters.vehicleId = query.vehicleId;
    if (query.category)
        filters.category = query.category;
    if (query.search) {
        filters.OR = [
            { description: { contains: query.search, mode: "insensitive" } },
            { category: { contains: query.search, mode: "insensitive" } },
        ];
    }
    const [data, total] = await Promise.all([
        client_1.prisma.expense.findMany({
            where: filters,
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { date: "desc" },
            include: { vehicle: true },
        }),
        client_1.prisma.expense.count({ where: filters }),
    ]);
    return {
        data,
        meta: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit),
        },
    };
}
