import { Router } from "express";
import {
  createActivity,
  deleteActivity,
  getAllActivities,
  updateActivity,
} from "../controllers/activityController";

const router: Router = Router();

router.route("/").get(getAllActivities).post(createActivity);
router.route("/:id").put(updateActivity).delete(deleteActivity);

export default router;
