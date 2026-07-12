import { z } from "zod";

export const createTripSchema = z.object({
  pickupLocation: z.string().min(2, { message: "Pickup location is required" }),
  destination: z.string().min(2, { message: "Destination is required" }),
  cargoWeightKg: z.number().int().positive({ message: "Cargo weight must be a positive integer" }),
  assignedDriverId: z.string().uuid({ message: "Assigned driver is required" }),
  assignedVehicleId: z.string().uuid({ message: "Assigned vehicle is required" }),
  distanceKm: z.number().int().positive({ message: "Distance must be a positive integer" }).optional(),
});

export const tripActionSchema = z.object({
  status: z.enum(["PENDING", "ACTIVE", "COMPLETED", "CANCELLED"]),
});

export const tripQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  status: z.enum(["PENDING", "ACTIVE", "COMPLETED", "CANCELLED"]).optional(),
  search: z.string().optional(),
});
