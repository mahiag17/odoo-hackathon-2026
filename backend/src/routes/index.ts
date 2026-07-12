import { Router } from "express";
import { authRouter } from "./authRoutes";
import { vehicleRouter } from "./vehicleRoutes";
import { driverRouter } from "./driverRoutes";
import { tripRouter } from "./tripRoutes";
import { maintenanceRouter } from "./maintenanceRoutes";
import { fuelRouter } from "./fuelRoutes";
import { dashboardRouter } from "./dashboardRoutes";
import { reportRouter } from "./reportRoutes";
import { settingsRouter } from "./settingsRoutes";
import { expenseRouter } from "./expenseRoutes";
import { notificationRouter } from "./notificationRoutes";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/vehicles", vehicleRouter);
apiRouter.use("/drivers", driverRouter);
apiRouter.use("/trips", tripRouter);
apiRouter.use("/maintenance", maintenanceRouter);
apiRouter.use("/fuel", fuelRouter);
apiRouter.use("/expenses", expenseRouter);
apiRouter.use("/notifications", notificationRouter);
apiRouter.use("/dashboard", dashboardRouter);
apiRouter.use("/reports", reportRouter);
apiRouter.use("/settings", settingsRouter);

apiRouter.get("/status", (req, res) => {
  res.json({ success: true, data: { name: "TransitOps API", version: "1.0" } });
});
