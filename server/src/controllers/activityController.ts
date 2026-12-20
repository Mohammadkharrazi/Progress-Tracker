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
