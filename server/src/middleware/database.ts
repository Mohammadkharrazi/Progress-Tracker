import type { RequestHandler } from "express";
import mongoose from "mongoose";

let connectionPromise: Promise<typeof mongoose> | undefined;

mongoose.connection.on("disconnected", () => {
  connectionPromise = undefined;
});

async function connectToDatabase(): Promise<void> {
  const uri = process.env.DB_LOCAL;

  if (!uri) {
    throw new Error("DB_LOCAL environment variable is not configured");
  }

  if (mongoose.connection.readyState === 1) {
    return;
  }

  connectionPromise ??= mongoose.connect(uri).catch((error: unknown) => {
    connectionPromise = undefined;
    throw error;
  });

  await connectionPromise;
}

export const ensureDatabaseConnection: RequestHandler = async (
  _req,
  _res,
  next,
) => {
  try {
    await connectToDatabase();
    next();
  } catch (error) {
    next(error);
  }
};
