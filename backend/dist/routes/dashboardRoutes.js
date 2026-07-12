"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dashboardRouter = void 0;
const express_1 = require("express");
const dashboardController_1 = require("../controllers/dashboardController");
const authenticate_1 = require("../middleware/authenticate");
exports.dashboardRouter = (0, express_1.Router)();
exports.dashboardRouter.use(authenticate_1.authenticate);
exports.dashboardRouter.get("/", dashboardController_1.getDashboardController);
