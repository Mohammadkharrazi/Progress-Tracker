import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

/* ---------- helpers ---------- */

interface AppError extends Error {
  statusCode?: number;
  code?: number;
}

const isDev = (): boolean => process.env.NODE_ENV === "development";

/**
 * Map any thrown error to a { statusCode, message } pair with
 * production-safe, human-readable messages.
 */
const classifyError = (
  err: AppError,
): { statusCode: number; message: string } => {
  // ---- Mongoose validation (missing required, custom validators, etc.) ----
  if (err instanceof mongoose.Error.ValidationError) {
    return {
      statusCode: 400,
      message: Object.values(err.errors)
        .map((e) => e.message)
        .join(", "),
    };
  }

  // ---- Mongoose CastError (bad ObjectId, wrong type, etc.) ----
  if (err instanceof mongoose.Error.CastError) {
    return {
      statusCode: 400,
      message: `Invalid value for field "${err.path}".`,
    };
  }

  // ---- Duplicate key (unique index violated) ----
  if (err.code === 11000) {
    return {
      statusCode: 409,
      message: "A record with the same unique value already exists.",
    };
  }

  // ---- Explicit errors we set with a statusCode (e.g. 404 from notFound) ----
  if (typeof err.statusCode === "number" && err.message) {
    return { statusCode: err.statusCode, message: err.message };
  }

  // ---- Unknown / unexpected error ----
  return {
    statusCode: 500,
    message: "Something went wrong on our side. Please try again later.",
  };
};

/* ---------- 404 fallback (route not matched) ---------- */

export const notFound = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const err = new Error(`Route not found: ${req.originalUrl}`) as AppError;
  err.statusCode = 404;
  next(err);
};

/* ---------- global error handler ---------- */

export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void => {
  if (isDev()) {
    // ---------- development: full details, no secrets hidden ----------
    const statusCode = err.statusCode ?? 500;
    res.status(statusCode).json({
      success: false,
      message: err.message || "Internal Server Error",
      statusCode,
      stack: err.stack,
      error: err,
    });
    return;
  }

  // ---------- production: safe messages only, no stack ----------
  const { statusCode, message } = classifyError(err);
  res.status(statusCode).json({
    success: false,
    message,
  });
};
