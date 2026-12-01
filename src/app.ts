import express, { Application, Request, Response } from "express";
import globalErrorHandler from "./middlewares/error.middleware";
import AppError from "./utils/AppError";
import { authRouter } from "./modules/auth/auth.route";

const app: Application = express();
app.use(express.json());

// server init
app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Event Hive");
});

// all routes
app.use("/api/v1/auth", authRouter);

// Global Error Handler
app.use(globalErrorHandler);

export default app;
