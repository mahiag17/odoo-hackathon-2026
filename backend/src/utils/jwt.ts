import jwt from "jsonwebtoken";
import { appConfig } from "../config/appConfig";
import type { Role } from "@prisma/client";

export interface JwtPayload {
  userId: string;
  role: Role;
}

export function signJwt(payload: JwtPayload) {
  return jwt.sign(payload, appConfig.jwtSecret, { expiresIn: "8h" });
}

export function verifyJwt(token: string): JwtPayload {
  return jwt.verify(token, appConfig.jwtSecret) as JwtPayload;
}
