"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerController = registerController;
exports.loginController = loginController;
exports.currentUserController = currentUserController;
const authService_1 = require("../services/authService");
const authValidator_1 = require("../validators/authValidator");
const baseController_1 = require("./baseController");
async function registerController(req, res, next) {
    try {
        const parsed = authValidator_1.registerSchema.parse(req.body);
        const user = await (0, authService_1.registerUser)(parsed);
        return (0, baseController_1.sendCreated)(res, user, "User registered successfully");
    }
    catch (error) {
        next(error);
    }
}
async function loginController(req, res, next) {
    try {
        const parsed = authValidator_1.loginSchema.parse(req.body);
        const result = await (0, authService_1.loginUser)(parsed.email, parsed.password);
        return (0, baseController_1.sendSuccess)(res, result, "Login successful");
    }
    catch (error) {
        next(error);
    }
}
async function currentUserController(req, res, next) {
    try {
        const auth = req.auth;
        if (!auth)
            return (0, baseController_1.sendError)(res, 401, "Unauthorized");
        const user = await (0, authService_1.getCurrentUser)(auth.userId);
        return (0, baseController_1.sendSuccess)(res, user, "Current user retrieved successfully");
    }
    catch (error) {
        next(error);
    }
}
