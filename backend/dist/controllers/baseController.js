"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendSuccess = sendSuccess;
exports.sendCreated = sendCreated;
exports.sendError = sendError;
function sendSuccess(res, data, message = "Success") {
    return res.status(200).json({ success: true, message, data });
}
function sendCreated(res, data, message = "Created") {
    return res.status(201).json({ success: true, message, data });
}
function sendError(res, status, message, details) {
    return res.status(status).json({ success: false, error: { message, details: details ?? null } });
}
