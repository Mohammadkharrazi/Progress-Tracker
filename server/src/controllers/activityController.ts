import { Request, Response, NextFunction } from "express";
import Activity, { IActivityDocument } from "../models/Activity";

export const getAllActivities = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const activities: IActivityDocument[] = await Activity.find().lean();
    res.status(200).json({
      success: true,
      count: activities.length,
      data: activities,
    });
  } catch (err) {
    next(err);
  }
};

export const createActivity = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { date, active, tasks } = req.body;

    // ---- date is required ----
    if (date === undefined || date === null || date === "") {
      res.status(400).json({
        success: false,
        message: "Activity date is required.",
      });
      return;
    }

    // ---- date must be a valid date value ----
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) {
      res.status(400).json({
        success: false,
        message: "Activity date is not a valid date.",
      });
      return;
    }

    // ---- tasks must NOT be supplied (or must be empty if present) ----
    if (tasks !== undefined) {
      if (!Array.isArray(tasks) || tasks.length > 0) {
        res.status(400).json({
          success: false,
          message:
            "New activities must start with no tasks. Add tasks after creation.",
        });
        return;
      }
    }

    // ---- build & save (tasks defaults to []) ----
    const activity = await Activity.create({
      date: parsedDate,
      active: typeof active === "boolean" ? active : false,
      tasks: [],
    });

    res.status(201).json({
      success: true,
      data: activity,
    });
  } catch (err) {
    next(err);
  }
};

export const updateActivity = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    const { date, active, tasks } = req.body;

    const parsedDate = new Date(date);
    // ---- build the replacement document (do NOT include _id) ----
    const replacement = {
      date: parsedDate,
      active: typeof active === "boolean" ? active : false,
      tasks: Array.isArray(tasks) ? tasks : [],
    };

    // ---- replace the document ----
    const updated = await Activity.findOneAndReplace({ _id: id }, replacement, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      res.status(404).json({
        success: false,
        message: `Activity with id ${id} not found.`,
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: updated,
    });
  } catch (err) {
    next(err);
  }
};

/* -------------------------------------------------------------
 * DELETE /api/activity/:id
 * Deletes the activity with the given id.
 * ------------------------------------------------------------- */
export const deleteActivity = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    // ---- delete the document ----
    const deleted = await Activity.findByIdAndDelete(id);

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: `Activity with id ${id} not found.`,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Activity deleted successfully.",
      data: deleted, // the document that was removed
    });
  } catch (err) {
    next(err);
  }
};
