"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = authenticate;
const jwt_1 = require("../utils/jwt");
function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : undefined;
    if (!token) {
        return res.status(401).json({ success: false, error: { message: "Authentication token missing" } });
    }
    try {
        const payload = (0, jwt_1.verifyJwt)(token);
        req.auth = {
            userId: payload.userId,
            role: payload.role,
        };
        next();
    }
    catch (error) {
        return res.status(401).json({ success: false, error: { message: "Invalid or expired token" } });
    }
}
