import { Router } from "express";
import { currentUserController, loginController, registerController } from "../controllers/authController";
import { authenticate } from "../middleware/authenticate";

export const authRouter = Router();

authRouter.post("/register", registerController);
authRouter.post("/login", loginController);
authRouter.get("/me", authenticate, currentUserController);
