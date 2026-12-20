import { task } from "./task";

export interface initialContext {
  activities: activity[];
}

export interface activity {
  date: string;
  _id?: string;
  active: boolean;
  tasks: task[];
}

export interface action {
  type: string;
  payload?: activity;
  payloadId?: string;
  payloadTasks?: task[];
}

export interface contextTypes {
  activities: activity[];
  isError: boolean;
  error: Error | null;
  addNewActivity: () => void;
  deleteTaskFromDB: (id: string) => void;
  updateActivities: (tasks: task[]) => void;
  handleDeleteActivity: (id: string) => void;
  handleAddActivityTasks: (activity: activity) => void;
  deleteStepFromDB: (task: task, stepId: string) => void;
}
