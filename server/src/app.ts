import express, { Application } from "express";
import cors from "cors";
import activityRoute from "./routes/activityRoute";
import { errorHandler, notFound } from "./middleware/errorHandler";
import { ensureDatabaseConnection } from "./middleware/database";

const app: Application = express();

/* ---------- middleware ---------- */
app.use(cors());
app.use(express.json());

app.use("/api", ensureDatabaseConnection);

/* ---------- routes ---------- */
app.use("/api/activity", activityRoute);

/* ---------- error handling ---------- */
app.use(notFound);
app.use(errorHandler);

export default app;
