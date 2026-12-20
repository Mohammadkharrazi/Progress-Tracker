import mongoose, { Schema, Document, Model } from "mongoose";

/* ---------- TypeScript interfaces ---------- */

export interface IStep {
  id: string;
  data: string;
  completed: boolean;
}

export interface ITask {
  id: string;
  title: string;
  steps: IStep[];
}

export interface IActivity {
  date: Date;
  active: boolean;
  tasks: ITask[];
}

export interface IActivityDocument extends IActivity, Document {}

/* ---------- Step sub-schema ---------- */

const stepSchema = new Schema<IStep>(
  {
    id: {
      type: String,
      required: [true, "Step id is required"],
      unique: true,
      trim: true,
    },
    data: {
      type: String,
      required: [true, "Step data (content) is required"],
      trim: true,
    },
    completed: {
      type: Boolean,
      required: [true, "Step completed status is required"],
      default: false,
    },
  },
  { _id: false }, // step has its own `id`, no need for Mongo's `_id`
);

/* ---------- Task sub-schema ---------- */

const taskSchema = new Schema<ITask>(
  {
    id: {
      type: String,
      required: [true, "Task id is required"],
      unique: true,
      trim: true,
    },
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
    },
    steps: {
      type: [stepSchema],
      required: [true, "Steps array is required"],
      validate: {
        validator: (v: IStep[]) => Array.isArray(v) && v.length > 0,
        message: "At least one step is required for each task",
      },
    },
  },
  { _id: false },
);

/* ---------- Activity schema ---------- */

const activitySchema = new Schema<IActivityDocument>(
  {
    date: {
      type: Date,
      required: [true, "Activity date is required"],
    },
    active: {
      type: Boolean,
      default: false,
    },
    tasks: {
      type: [taskSchema],
      default: [],
    },
  },
  { timestamps: true },
);

/* ---------- Model ---------- */

const Activity: Model<IActivityDocument> = mongoose.model<IActivityDocument>(
  "Activity",
  activitySchema,
  "activity",
);

export default Activity;
