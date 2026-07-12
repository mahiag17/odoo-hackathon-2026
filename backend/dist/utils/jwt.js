"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signJwt = signJwt;
exports.verifyJwt = verifyJwt;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const appConfig_1 = require("../config/appConfig");
function signJwt(payload) {
    return jsonwebtoken_1.default.sign(payload, appConfig_1.appConfig.jwtSecret, { expiresIn: "8h" });
}
function verifyJwt(token) {
    return jsonwebtoken_1.default.verify(token, appConfig_1.appConfig.jwtSecret);
}
