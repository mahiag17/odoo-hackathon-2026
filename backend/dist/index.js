"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const dotenv_1 = __importDefault(require("dotenv"));
const appConfig_1 = require("./config/appConfig");
const routes_1 = require("./routes");
const errorHandler_1 = require("./middleware/errorHandler");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)({ origin: appConfig_1.appConfig.frontendUrl, credentials: true }));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cookie_parser_1.default)());
app.use("/api/v1", routes_1.apiRouter);
app.use("/health", (req, res) => res.status(200).json({ status: "ok", uptime: process.uptime() }));
app.use(errorHandler_1.errorHandler);
const port = appConfig_1.appConfig.port;
app.listen(port, () => {
    console.log(`TransitOps backend listening on http://localhost:${port}`);
});
