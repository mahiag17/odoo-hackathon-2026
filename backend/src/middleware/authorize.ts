import { Request, Response, NextFunction } from "express";
import type { Role } from "@prisma/client";

export function authorize(allowedRoles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const auth = (req as any).auth;
    if (!auth) {
      return res.status(401).json({ success: false, error: { message: "Unauthorized" } });
    }

    if (!allowedRoles.includes(auth.role as Role)) {
      return res.status(403).json({ success: false, error: { message: "Forbidden" } });
    }

    next();
  };
}
