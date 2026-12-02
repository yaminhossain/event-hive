import express, { Application, Request, Response } from "express";
import globalErrorHandler from "./middlewares/error.middleware";

import { authRouter } from "./modules/auth/auth.route";
import { eventRouter } from "./modules/event/event.route";
import { bookingRouter } from "./modules/booking/booking.route";


const app: Application = express();
app.use(express.json());

// server init
app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Event Hive");
});

// all routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/events", eventRouter);
app.use("/api/v1/bookings", bookingRouter);

// Global Error Handler
app.use(globalErrorHandler);

export default app;
