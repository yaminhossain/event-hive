import express, { Application, Request, Response } from "express";
import globalErrorHandler from "./middlewares/error.middleware";
import AppError from "./utils/AppError";

const app: Application = express();

app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Event Hive");
});

// Global Error Handler
app.use(globalErrorHandler);

export default app;
