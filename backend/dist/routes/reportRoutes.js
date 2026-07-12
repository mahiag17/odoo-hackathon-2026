"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reportRouter = void 0;
const express_1 = require("express");
const reportController_1 = require("../controllers/reportController");
const authenticate_1 = require("../middleware/authenticate");
exports.reportRouter = (0, express_1.Router)();
exports.reportRouter.use(authenticate_1.authenticate);
exports.reportRouter.get("/", reportController_1.getReportsController);
