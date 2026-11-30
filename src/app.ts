import express, { Application, Request, Response } from "express";
import globalErrorHandler from "./middlewares/globalErrorHandler";
import AppError from "./utils/AppError";

const app: Application = express();

app.get("/", (req: Request, res: Response) => {
  throw new AppError("TEST ERROR", 404, [
    {
      field: "token",
      message: "Invalid Token",
    },
  ]);
  res.send("Welcome to Event Hive");
});

// Global Error Handler
app.use(globalErrorHandler);

export default app;
