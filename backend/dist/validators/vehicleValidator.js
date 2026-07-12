"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vehicleQuerySchema = exports.updateVehicleSchema = exports.createVehicleSchema = void 0;
const zod_1 = require("zod");
exports.createVehicleSchema = zod_1.z.object({
    numberPlate: zod_1.z.string().min(1, { message: "Vehicle number is required" }),
    type: zod_1.z.enum(["BUS", "TRUCK", "VAN", "SEDAN", "OTHER"]),
    capacityKg: zod_1.z.number().int().positive({ message: "Capacity must be a positive integer" }),
    mileage: zod_1.z.number().int().nonnegative({ message: "Mileage must be a non-negative integer" }),
    purchaseDate: zod_1.z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
        message: "Valid purchase date is required",
    }),
    insuranceExpiry: zod_1.z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
        message: "Valid insurance expiry date is required",
    }),
    fitnessExpiry: zod_1.z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
        message: "Valid fitness expiry date is required",
    }),
    status: zod_1.z.enum(["AVAILABLE", "ON_TRIP", "MAINTENANCE", "INACTIVE"]).optional(),
    isAvailable: zod_1.z.boolean().optional(),
});
exports.updateVehicleSchema = exports.createVehicleSchema.partial();
exports.vehicleQuerySchema = zod_1.z.object({
    page: zod_1.z.string().optional(),
    limit: zod_1.z.string().optional(),
    status: zod_1.z.enum(["AVAILABLE", "ON_TRIP", "MAINTENANCE", "INACTIVE"]).optional(),
    type: zod_1.z.enum(["BUS", "TRUCK", "VAN", "SEDAN", "OTHER"]).optional(),
    available: zod_1.z.string().optional(),
    search: zod_1.z.string().optional(),
});
