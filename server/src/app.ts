import express, { Application } from "express";
import cors from "cors";
import activityRoute from "./routes/activityRoute";
import { errorHandler, notFound } from "./middleware/errorHandler";

const app: Application = express();

/* ---------- middleware ---------- */
app.use(cors());
app.use(express.json());

/* ---------- routes ---------- */
app.use("/api/activity", activityRoute);

/* ---------- error handling (must be last) ---------- */
app.use(notFound);
app.use(errorHandler);

export default app;
