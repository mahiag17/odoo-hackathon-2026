import dotenv from "dotenv";

dotenv.config();

export const appConfig = {
  port: Number(process.env.PORT ?? 5000),
  jwtSecret: process.env.JWT_SECRET ?? "transitops_secret",
  frontendUrl: process.env.FRONTEND_URL ?? "http://localhost:5173",
  env: process.env.NODE_ENV ?? "development",
};
