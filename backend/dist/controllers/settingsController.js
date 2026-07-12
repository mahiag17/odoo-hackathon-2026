"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSettingsRolesController = getSettingsRolesController;
exports.listUsersController = listUsersController;
exports.updateUserRoleController = updateUserRoleController;
const settingsService_1 = require("../services/settingsService");
const baseController_1 = require("./baseController");
async function getSettingsRolesController(req, res, next) {
    try {
        const roles = await (0, settingsService_1.getRoles)();
        return (0, baseController_1.sendSuccess)(res, roles, "Roles retrieved successfully");
    }
    catch (error) {
        next(error);
    }
}
async function listUsersController(req, res, next) {
    try {
        const users = await (0, settingsService_1.listUsers)();
        return (0, baseController_1.sendSuccess)(res, users, "Users listed successfully");
    }
    catch (error) {
        next(error);
    }
}
async function updateUserRoleController(req, res, next) {
    try {
        const { userId, role, isActive } = req.body;
        if (!userId || !role || typeof isActive !== "boolean") {
            return (0, baseController_1.sendError)(res, 400, "userId, role, and isActive are required");
        }
        const updated = await (0, settingsService_1.updateUserRole)(userId, role, isActive);
        return (0, baseController_1.sendSuccess)(res, updated, "User role updated successfully");
    }
    catch (error) {
        next(error);
    }
}
