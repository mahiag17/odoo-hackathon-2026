"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.maintenanceQuerySchema = exports.updateMaintenanceSchema = exports.createMaintenanceSchema = void 0;
const zod_1 = require("zod");
exports.createMaintenanceSchema = zod_1.z.object({
    vehicleId: zod_1.z.string().uuid({ message: "Vehicle is required" }),
    serviceDate: zod_1.z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
        message: "Valid service date is required",
    }),
    cost: zod_1.z.number().nonnegative({ message: "Cost must be a non-negative number" }),
    reason: zod_1.z.string().min(5, { message: "Reason is required" }),
    garage: zod_1.z.string().min(2, { message: "Garage name is required" }),
    status: zod_1.z.enum(["SCHEDULED", "IN_PROGRESS", "COMPLETED"]).optional(),
});
exports.updateMaintenanceSchema = exports.createMaintenanceSchema.partial();
exports.maintenanceQuerySchema = zod_1.z.object({
    page: zod_1.z.string().optional(),
    limit: zod_1.z.string().optional(),
    status: zod_1.z.enum(["SCHEDULED", "IN_PROGRESS", "COMPLETED"]).optional(),
    search: zod_1.z.string().optional(),
});
