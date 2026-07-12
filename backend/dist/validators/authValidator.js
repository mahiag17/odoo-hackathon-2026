"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSchema = exports.loginSchema = void 0;
const zod_1 = require("zod");
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string().email({ message: "Valid email is required" }),
    password: zod_1.z.string().min(8, { message: "Password must be at least 8 characters" }),
});
exports.registerSchema = zod_1.z.object({
    firstName: zod_1.z.string().min(2, { message: "First name is required" }),
    lastName: zod_1.z.string().min(2, { message: "Last name is required" }),
    email: zod_1.z.string().email({ message: "Valid email is required" }),
    password: zod_1.z.string().min(8, { message: "Password must be at least 8 characters" }),
    role: zod_1.z.enum(["FLEET_MANAGER", "DISPATCHER", "SAFETY_OFFICER", "FINANCIAL_ANALYST"]),
});
