import { z } from "zod";

export const createFuelLogSchema = z.object({
  vehicleId: z.string().uuid({ message: "Vehicle is required" }),
  date: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Valid date is required",
  }),
  litres: z.number().positive({ message: "Litres must be a positive number" }),
  pricePerLitre: z.number().positive({ message: "Price per litre must be positive" }),
  mileage: z.number().int().nonnegative({ message: "Mileage must be a non-negative integer" }),
  expense: z.number().nonnegative({ message: "Expense must be a non-negative number" }).optional(),
  fuelEfficiency: z.number().positive({ message: "Fuel efficiency must be a positive number" }).optional(),
});

export const updateFuelLogSchema = createFuelLogSchema.partial();

export const fuelQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  search: z.string().optional(),
  vehicleId: z.string().uuid().optional(),
});
