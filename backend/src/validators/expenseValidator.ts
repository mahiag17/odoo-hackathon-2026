import { z } from "zod";

export const createExpenseSchema = z.object({
  vehicleId: z.string().uuid({ message: "Vehicle is required" }),
  category: z.enum(["MAINTENANCE", "FUEL", "TOLL", "PARKING", "OTHER"]),
  amount: z.number().positive({ message: "Amount must be a positive number" }),
  description: z.string().min(3, { message: "Description is required" }),
  date: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Valid date is required",
  }),
});

export const updateExpenseSchema = createExpenseSchema.partial();

export const expenseQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  vehicleId: z.string().uuid().optional(),
  category: z.enum(["MAINTENANCE", "FUEL", "TOLL", "PARKING", "OTHER"]).optional(),
  search: z.string().optional(),
});
