import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./app";

// Load env vars BEFORE anything reads process.env
dotenv.config({ path: "./config.env" });

const PORT: number = Number(process.env.PORT) || 5000;
const DB_LOCAL: string = process.env.DB_LOCAL as string;
const NODE_ENV: string = process.env.NODE_ENV || "development";

if (!DB_LOCAL) {
  console.error("❌ DB_LOCAL is not defined in config.env");
  process.exit(1);
}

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

process.on("SIGINT", async () => {
  await mongoose.connection.close();
  console.log("🛑 MongoDB connection closed, exiting...");
  process.exit(0);
});
