import { Request, Response, NextFunction } from "express";
import { AuthRequest } from "../middleware/authenticate";
import { createTrip, getTripById, listTrips, updateTripStatus } from "../services/tripService";
import { createTripSchema, tripActionSchema, tripQuerySchema } from "../validators/tripValidator";
import { sendCreated, sendError, sendSuccess } from "./baseController";

export async function createTripController(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const parsed = createTripSchema.parse(req.body);
    if (!req.auth) return sendError(res, 401, "Unauthorized");
    const trip = await createTrip({
      ...parsed,
      createdById: req.auth.userId,
    });
    return sendCreated(res, trip, "Trip created successfully");
  } catch (error) {
    next(error);
  }
}

export async function listTripsController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = tripQuerySchema.parse(req.query);
    const result = await listTrips({
      page: parsed.page ? Number(parsed.page) : 1,
      limit: parsed.limit ? Number(parsed.limit) : 20,
      status: parsed.status as any,
      search: parsed.search,
    });
    return sendSuccess(res, result, "Trips listed successfully");
  } catch (error) {
    next(error);
  }
}

export async function getTripController(req: Request, res: Response, next: NextFunction) {
  try {
    const trip = await getTripById(req.params.id);
    if (!trip) return sendError(res, 404, "Trip not found");
    return sendSuccess(res, trip, "Trip retrieved successfully");
  } catch (error) {
    next(error);
  }
}

export async function updateTripStatusController(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const parsed = tripActionSchema.parse(req.body);
    if (!req.auth) return sendError(res, 401, "Unauthorized");
    const trip = await updateTripStatus(req.params.id, parsed.status as any, req.auth.userId);
    return sendSuccess(res, trip, `Trip ${parsed.status.toLowerCase()} successfully`);
  } catch (error) {
    next(error);
  }
}
