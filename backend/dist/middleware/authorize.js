"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = authorize;
function authorize(allowedRoles) {
    return (req, res, next) => {
        const auth = req.auth;
        if (!auth) {
            return res.status(401).json({ success: false, error: { message: "Unauthorized" } });
        }
        if (!allowedRoles.includes(auth.role)) {
            return res.status(403).json({ success: false, error: { message: "Forbidden" } });
        }
        next();
    };
}
