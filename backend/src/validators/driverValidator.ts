import { z } from "zod";

export const createDriverSchema = z.object({
  fullName: z.string().min(2, { message: "Driver name is required" }),
  licenseNumber: z.string().min(8, { message: "License number is required" }),
  licenseExpiry: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Valid license expiry date is required",
  }),
  phone: z.string().min(8, { message: "Phone number is required" }),
  safetyScore: z.number().min(0).max(100).optional(),
  status: z.enum(["AVAILABLE", "ON_TRIP", "OFF_DUTY", "SUSPENDED"]).optional(),
  assignedVehicleId: z.string().nullable().optional(),
});

export const updateDriverSchema = createDriverSchema.partial();

export const driverQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  status: z.enum(["AVAILABLE", "ON_TRIP", "OFF_DUTY", "SUSPENDED"]).optional(),
  search: z.string().optional(),
});
