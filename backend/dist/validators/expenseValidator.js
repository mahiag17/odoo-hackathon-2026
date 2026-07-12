"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.expenseQuerySchema = exports.updateExpenseSchema = exports.createExpenseSchema = void 0;
const zod_1 = require("zod");
exports.createExpenseSchema = zod_1.z.object({
    vehicleId: zod_1.z.string().uuid({ message: "Vehicle is required" }),
    category: zod_1.z.enum(["MAINTENANCE", "FUEL", "TOLL", "PARKING", "OTHER"]),
    amount: zod_1.z.number().positive({ message: "Amount must be a positive number" }),
    description: zod_1.z.string().min(3, { message: "Description is required" }),
    date: zod_1.z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
        message: "Valid date is required",
    }),
});
exports.updateExpenseSchema = exports.createExpenseSchema.partial();
exports.expenseQuerySchema = zod_1.z.object({
    page: zod_1.z.string().optional(),
    limit: zod_1.z.string().optional(),
    vehicleId: zod_1.z.string().uuid().optional(),
    category: zod_1.z.enum(["MAINTENANCE", "FUEL", "TOLL", "PARKING", "OTHER"]).optional(),
    search: zod_1.z.string().optional(),
});
