import { Router } from "express";
import { getAllActivities } from "../controllers/activityController";

const router: Router = Router();

router.get("/", getAllActivities);

export default router;
