import { Request, Response } from "express";

export function sendSuccess(res: Response, data: unknown, message = "Success") {
  return res.status(200).json({ success: true, message, data });
}

export function sendCreated(res: Response, data: unknown, message = "Created") {
  return res.status(201).json({ success: true, message, data });
}

export function sendError(res: Response, status: number, message: string, details?: unknown) {
  return res.status(status).json({ success: false, error: { message, details: details ?? null } });
}
