import { Request, Response, NextFunction } from "express";
import { getCurrentUser, loginUser, registerUser } from "../services/authService";
import { loginSchema, registerSchema } from "../validators/authValidator";
import { sendCreated, sendError, sendSuccess } from "./baseController";

export async function registerController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = registerSchema.parse(req.body);
    const user = await registerUser(parsed);
    return sendCreated(res, user, "User registered successfully");
  } catch (error) {
    next(error);
  }
}

export async function loginController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = loginSchema.parse(req.body);
    const result = await loginUser(parsed.email, parsed.password);
    return sendSuccess(res, result, "Login successful");
  } catch (error) {
    next(error);
  }
}

export async function currentUserController(req: Request, res: Response, next: NextFunction) {
  try {
    const auth = (req as any).auth;
    if (!auth) return sendError(res, 401, "Unauthorized");
    const user = await getCurrentUser(auth.userId);
    return sendSuccess(res, user, "Current user retrieved successfully");
  } catch (error) {
    next(error);
  }
}
