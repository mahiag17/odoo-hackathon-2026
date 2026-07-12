import { prisma } from "../prisma/client";
import type { ExpenseCategory } from "@prisma/client";

export async function createExpense(payload: {
  vehicleId: string;
  category: ExpenseCategory;
  amount: number;
  description: string;
  date: Date;
}) {
  const vehicle = await prisma.vehicle.findUnique({ where: { id: payload.vehicleId } });
  if (!vehicle) throw { status: 404, message: "Vehicle not found" };

  return prisma.expense.create({
    data: {
      vehicleId: payload.vehicleId,
      category: payload.category,
      amount: payload.amount,
      description: payload.description,
      date: payload.date,
    },
  });
}

export async function updateExpense(expenseId: string, payload: Partial<{
  vehicleId: string;
  category: ExpenseCategory;
  amount: number;
  description: string;
  date: Date;
}>) {
  return prisma.expense.update({ where: { id: expenseId }, data: payload });
}

export async function getExpenseById(expenseId: string) {
  return prisma.expense.findUnique({ where: { id: expenseId }, include: { vehicle: true } });
}

export async function deleteExpense(expenseId: string) {
  return prisma.expense.delete({ where: { id: expenseId } });
}

export async function listExpenses(query: {
  page?: number;
  limit?: number;
  vehicleId?: string;
  category?: ExpenseCategory;
  search?: string;
}) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const filters: any = {};

  if (query.vehicleId) filters.vehicleId = query.vehicleId;
  if (query.category) filters.category = query.category;
  if (query.search) {
    filters.OR = [
      { description: { contains: query.search, mode: "insensitive" } },
      { category: { contains: query.search, mode: "insensitive" } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.expense.findMany({
      where: filters,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { date: "desc" },
      include: { vehicle: true },
    }),
    prisma.expense.count({ where: filters }),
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
