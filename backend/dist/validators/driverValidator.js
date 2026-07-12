"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.driverQuerySchema = exports.updateDriverSchema = exports.createDriverSchema = void 0;
const zod_1 = require("zod");
exports.createDriverSchema = zod_1.z.object({
    fullName: zod_1.z.string().min(2, { message: "Driver name is required" }),
    licenseNumber: zod_1.z.string().min(8, { message: "License number is required" }),
    licenseExpiry: zod_1.z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
        message: "Valid license expiry date is required",
    }),
    phone: zod_1.z.string().min(8, { message: "Phone number is required" }),
    safetyScore: zod_1.z.number().min(0).max(100).optional(),
    status: zod_1.z.enum(["AVAILABLE", "ON_TRIP", "OFF_DUTY", "SUSPENDED"]).optional(),
    assignedVehicleId: zod_1.z.string().nullable().optional(),
});
exports.updateDriverSchema = exports.createDriverSchema.partial();
exports.driverQuerySchema = zod_1.z.object({
    page: zod_1.z.string().optional(),
    limit: zod_1.z.string().optional(),
    status: zod_1.z.enum(["AVAILABLE", "ON_TRIP", "OFF_DUTY", "SUSPENDED"]).optional(),
    search: zod_1.z.string().optional(),
});
