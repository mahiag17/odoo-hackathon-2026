import { Request, Response, NextFunction } from "express";
import { getRoles, listUsers, updateUserRole } from "../services/settingsService";
import { sendSuccess, sendError } from "./baseController";

export async function getSettingsRolesController(req: Request, res: Response, next: NextFunction) {
  try {
    const roles = await getRoles();
    return sendSuccess(res, roles, "Roles retrieved successfully");
  } catch (error) {
    next(error);
  }
}

export async function listUsersController(req: Request, res: Response, next: NextFunction) {
  try {
    const users = await listUsers();
    return sendSuccess(res, users, "Users listed successfully");
  } catch (error) {
    next(error);
  }
}

export async function updateUserRoleController(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId, role, isActive } = req.body;
    if (!userId || !role || typeof isActive !== "boolean") {
      return sendError(res, 400, "userId, role, and isActive are required");
    }

    const updated = await updateUserRole(userId, role, isActive);
    return sendSuccess(res, updated, "User role updated successfully");
  } catch (error) {
    next(error);
  }
}
