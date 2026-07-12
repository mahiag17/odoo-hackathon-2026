import { Router } from "express";
import { authorize } from "../middleware/authorize";
import { authenticate } from "../middleware/authenticate";
import {
  getSettingsRolesController,
  listUsersController,
  updateUserRoleController,
} from "../controllers/settingsController";

export const settingsRouter = Router();

settingsRouter.use(authenticate);
settingsRouter.get("/roles", authorize(["FLEET_MANAGER", "DISPATCHER", "SAFETY_OFFICER", "FINANCIAL_ANALYST"]), getSettingsRolesController);
settingsRouter.get("/users", authorize(["FLEET_MANAGER"]), listUsersController);
settingsRouter.put("/users/role", authorize(["FLEET_MANAGER"]), updateUserRoleController);
