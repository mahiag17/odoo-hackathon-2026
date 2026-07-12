import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { appConfig } from "./config/appConfig";
import { apiRouter } from "./routes";
import { errorHandler } from "./middleware/errorHandler";

dotenv.config();

const app = express();

app.use(cors({ origin: appConfig.frontendUrl, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/v1", apiRouter);
app.use("/health", (req, res) => res.status(200).json({ status: "ok", uptime: process.uptime() }));
app.use(errorHandler);

const port = appConfig.port;
app.listen(port, () => {
  console.log(`TransitOps backend listening on http://localhost:${port}`);
});
