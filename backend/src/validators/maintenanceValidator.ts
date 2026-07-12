import { z } from "zod";

export const createMaintenanceSchema = z.object({
  vehicleId: z.string().uuid({ message: "Vehicle is required" }),
  serviceDate: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Valid service date is required",
  }),
  cost: z.number().nonnegative({ message: "Cost must be a non-negative number" }),
  reason: z.string().min(5, { message: "Reason is required" }),
  garage: z.string().min(2, { message: "Garage name is required" }),
  status: z.enum(["SCHEDULED", "IN_PROGRESS", "COMPLETED"]).optional(),
});

export const updateMaintenanceSchema = createMaintenanceSchema.partial();

export const maintenanceQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  status: z.enum(["SCHEDULED", "IN_PROGRESS", "COMPLETED"]).optional(),
  search: z.string().optional(),
});
