import { Router } from "express";
import { authControllers } from "./auth.controller";

const router = Router();
router.post("/signup", authControllers.singUpUser);
router.post("/login", authControllers.logInUser);

export const authRouter = router;
