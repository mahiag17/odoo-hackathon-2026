"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTripController = createTripController;
exports.listTripsController = listTripsController;
exports.getTripController = getTripController;
exports.updateTripStatusController = updateTripStatusController;
const tripService_1 = require("../services/tripService");
const tripValidator_1 = require("../validators/tripValidator");
const baseController_1 = require("./baseController");
async function createTripController(req, res, next) {
    try {
        const parsed = tripValidator_1.createTripSchema.parse(req.body);
        if (!req.auth)
            return (0, baseController_1.sendError)(res, 401, "Unauthorized");
        const trip = await (0, tripService_1.createTrip)({
            ...parsed,
            createdById: req.auth.userId,
        });
        return (0, baseController_1.sendCreated)(res, trip, "Trip created successfully");
    }
    catch (error) {
        next(error);
    }
}
async function listTripsController(req, res, next) {
    try {
        const parsed = tripValidator_1.tripQuerySchema.parse(req.query);
        const result = await (0, tripService_1.listTrips)({
            page: parsed.page ? Number(parsed.page) : 1,
            limit: parsed.limit ? Number(parsed.limit) : 20,
            status: parsed.status,
            search: parsed.search,
        });
        return (0, baseController_1.sendSuccess)(res, result, "Trips listed successfully");
    }
    catch (error) {
        next(error);
    }
}
async function getTripController(req, res, next) {
    try {
        const trip = await (0, tripService_1.getTripById)(req.params.id);
        if (!trip)
            return (0, baseController_1.sendError)(res, 404, "Trip not found");
        return (0, baseController_1.sendSuccess)(res, trip, "Trip retrieved successfully");
    }
    catch (error) {
        next(error);
    }
}
async function updateTripStatusController(req, res, next) {
    try {
        const parsed = tripValidator_1.tripActionSchema.parse(req.body);
        if (!req.auth)
            return (0, baseController_1.sendError)(res, 401, "Unauthorized");
        const trip = await (0, tripService_1.updateTripStatus)(req.params.id, parsed.status, req.auth.userId);
        return (0, baseController_1.sendSuccess)(res, trip, `Trip ${parsed.status.toLowerCase()} successfully`);
    }
    catch (error) {
        next(error);
    }
}
