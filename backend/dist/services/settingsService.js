"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRoles = getRoles;
exports.listUsers = listUsers;
exports.updateUserRole = updateUserRole;
const client_1 = require("../prisma/client");
async function getRoles() {
    return client_1.prisma.user.findMany({
        select: { role: true },
        distinct: ["role"],
    });
}
async function listUsers() {
    return client_1.prisma.user.findMany({
        select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true,
            isActive: true,
            createdAt: true,
            updatedAt: true,
        },
        orderBy: { createdAt: "desc" },
    });
}
async function updateUserRole(userId, role, isActive) {
    return client_1.prisma.user.update({
        where: { id: userId },
        data: { role: role, isActive },
    });
}
