import { Request, Response, NextFunction } from "express";
import AppError, { ErrorFields } from "../utils/AppError";

import jwt from "jsonwebtoken";

const globalErrorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statusCode = 500;
  let message = "Something went wrong";
  let errors: ErrorFields[] | undefined;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    errors = err.errors;
  } else if (err instanceof jwt.TokenExpiredError) {
    statusCode = 401;
    message = "Token expired";
  } else if (err instanceof jwt.JsonWebTokenError) {
    statusCode = 401;
    message = "Invalid token";
  } else {
    console.error(err);
  }

  res.status(statusCode).send({
    success: false,
    message,
    ...(errors && { errors }),
  });
};
export default globalErrorHandler;
