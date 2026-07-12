"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUser = registerUser;
exports.loginUser = loginUser;
exports.getCurrentUser = getCurrentUser;
const bcrypt_1 = __importDefault(require("bcrypt"));
const client_1 = require("../prisma/client");
const jwt_1 = require("../utils/jwt");
const SALT_ROUNDS = 12;
async function registerUser(data) {
    const existing = await client_1.prisma.user.findUnique({ where: { email: data.email } });
    if (existing) {
        throw { status: 409, message: "User with this email already exists" };
    }
    const hashedPassword = await bcrypt_1.default.hash(data.password, SALT_ROUNDS);
    const user = await client_1.prisma.user.create({
        data: {
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            password: hashedPassword,
            role: data.role,
        },
    });
    return {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
    };
}
async function loginUser(email, password) {
    const user = await client_1.prisma.user.findUnique({ where: { email } });
    if (!user) {
        throw { status: 401, message: "Invalid email or password" };
    }
    const isValid = await bcrypt_1.default.compare(password, user.password);
    if (!isValid) {
        throw { status: 401, message: "Invalid email or password" };
    }
    const token = (0, jwt_1.signJwt)({ userId: user.id, role: user.role });
    return {
        token,
        user: {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role,
        },
    };
}
async function getCurrentUser(userId) {
    const user = await client_1.prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true,
            isActive: true,
        },
    });
    if (!user)
        throw { status: 404, message: "User not found" };
    return user;
}
