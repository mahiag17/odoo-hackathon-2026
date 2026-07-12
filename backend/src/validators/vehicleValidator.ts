import { z } from "zod";

export const createVehicleSchema = z.object({
  numberPlate: z.string().min(1, { message: "Vehicle number is required" }),
  type: z.enum(["BUS", "TRUCK", "VAN", "SEDAN", "OTHER"]),
  capacityKg: z.number().int().positive({ message: "Capacity must be a positive integer" }),
  mileage: z.number().int().nonnegative({ message: "Mileage must be a non-negative integer" }),
  purchaseDate: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Valid purchase date is required",
  }),
  insuranceExpiry: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Valid insurance expiry date is required",
  }),
  fitnessExpiry: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Valid fitness expiry date is required",
  }),
  status: z.enum(["AVAILABLE", "ON_TRIP", "MAINTENANCE", "INACTIVE"]).optional(),
  isAvailable: z.boolean().optional(),
});

export const updateVehicleSchema = createVehicleSchema.partial();

export const vehicleQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  status: z.enum(["AVAILABLE", "ON_TRIP", "MAINTENANCE", "INACTIVE"]).optional(),
  type: z.enum(["BUS", "TRUCK", "VAN", "SEDAN", "OTHER"]).optional(),
  available: z.string().optional(),
  search: z.string().optional(),
});
