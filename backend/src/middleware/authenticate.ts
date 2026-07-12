import { Request, Response, NextFunction } from "express";
import { verifyJwt } from "../utils/jwt";

export interface AuthRequest extends Request {
  auth?: {
    userId: string;
    role: string;
  };
}

export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : undefined;

  if (!token) {
    return res.status(401).json({ success: false, error: { message: "Authentication token missing" } });
  }

  try {
    const payload = verifyJwt(token);
    req.auth = {
      userId: payload.userId,
      role: payload.role,
    };
    next();
  } catch (error) {
    return res.status(401).json({ success: false, error: { message: "Invalid or expired token" } });
  }
}
