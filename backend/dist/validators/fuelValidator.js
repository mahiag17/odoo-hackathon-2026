"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fuelQuerySchema = exports.updateFuelLogSchema = exports.createFuelLogSchema = void 0;
const zod_1 = require("zod");
exports.createFuelLogSchema = zod_1.z.object({
    vehicleId: zod_1.z.string().uuid({ message: "Vehicle is required" }),
    date: zod_1.z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
        message: "Valid date is required",
    }),
    litres: zod_1.z.number().positive({ message: "Litres must be a positive number" }),
    pricePerLitre: zod_1.z.number().positive({ message: "Price per litre must be positive" }),
    mileage: zod_1.z.number().int().nonnegative({ message: "Mileage must be a non-negative integer" }),
    expense: zod_1.z.number().nonnegative({ message: "Expense must be a non-negative number" }).optional(),
    fuelEfficiency: zod_1.z.number().positive({ message: "Fuel efficiency must be a positive number" }).optional(),
});
exports.updateFuelLogSchema = exports.createFuelLogSchema.partial();
exports.fuelQuerySchema = zod_1.z.object({
    page: zod_1.z.string().optional(),
    limit: zod_1.z.string().optional(),
    search: zod_1.z.string().optional(),
    vehicleId: zod_1.z.string().uuid().optional(),
});
