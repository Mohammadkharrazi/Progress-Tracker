import express, { Application, Request, Response } from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// Load env vars from config.env (must come BEFORE using process.env.*)
dotenv.config({ path: "./config.env" });

const app: Application = express();

// ---- middleware ----
app.use(cors());
app.use(express.json());

// ---- env vars ----
const PORT: number = Number(process.env.PORT) || 5000;
const DB_LOCAL: string = process.env.DB_LOCAL as string;
const NODE_ENV: string = process.env.NODE_ENV || "development";

// sanity check
if (!DB_LOCAL) {
  console.error("❌ DB_LOCAL is not defined in config.env");
  process.exit(1);
}

// ---- simple test route ----
app.get("/", (req: Request, res: Response) => {
  res.json({ message: "API is running 🚀", env: NODE_ENV });
});

// ---- connect to MongoDB then start server ----
mongoose
  .connect(DB_LOCAL)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server running in ${NODE_ENV} mode on port ${PORT}`);
    });
  })
  .catch((err: Error) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });

// graceful shutdown
process.on("SIGINT", async () => {
  await mongoose.connection.close();
  console.log("🛑 MongoDB connection closed, exiting...");
  process.exit(0);
});
