import type {
  Request,
  Response,
  NextFunction,
  ErrorRequestHandler,
} from "express";

import mongoose from "mongoose";
import { AppError } from "../utils/app-error.ts";
import { env } from "../config/env.ts";

export const notFoundHandler = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
};

export const errorHandler: ErrorRequestHandler = (
  error: unknown,
  _req,
  res: Response,
  _next,
) => {
  let statusCode = 500;
  let message = "Internal server error";

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(", ");
  } else if (error instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = "Invalid resource identifier";
  } else if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  ) {
    statusCode = 409;

    const keyPattern = "keyPattern" in error ? error.keyPattern : undefined;

    if (
      keyPattern &&
      typeof keyPattern === "object" &&
      "username" in keyPattern
    ) {
      message = "Username is already taken";
    } else if (
      keyPattern &&
      typeof keyPattern === "object" &&
      "mobileNumber" in keyPattern
    ) {
      message = "Mobile number is already registered";
    } else {
      message = "Email is already registered";
    }
  }

  if (env.NODE_ENV === "development") {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(env.NODE_ENV === "development" &&
      error instanceof Error && {
        stack: error.stack,
      }),
  });
};
