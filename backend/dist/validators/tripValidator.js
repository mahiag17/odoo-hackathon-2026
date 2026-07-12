"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tripQuerySchema = exports.tripActionSchema = exports.createTripSchema = void 0;
const zod_1 = require("zod");
exports.createTripSchema = zod_1.z.object({
    pickupLocation: zod_1.z.string().min(2, { message: "Pickup location is required" }),
    destination: zod_1.z.string().min(2, { message: "Destination is required" }),
    cargoWeightKg: zod_1.z.number().int().positive({ message: "Cargo weight must be a positive integer" }),
    assignedDriverId: zod_1.z.string().uuid({ message: "Assigned driver is required" }),
    assignedVehicleId: zod_1.z.string().uuid({ message: "Assigned vehicle is required" }),
    distanceKm: zod_1.z.number().int().positive({ message: "Distance must be a positive integer" }).optional(),
});
exports.tripActionSchema = zod_1.z.object({
    status: zod_1.z.enum(["PENDING", "ACTIVE", "COMPLETED", "CANCELLED"]),
});
exports.tripQuerySchema = zod_1.z.object({
    page: zod_1.z.string().optional(),
    limit: zod_1.z.string().optional(),
    status: zod_1.z.enum(["PENDING", "ACTIVE", "COMPLETED", "CANCELLED"]).optional(),
    search: zod_1.z.string().optional(),
});
