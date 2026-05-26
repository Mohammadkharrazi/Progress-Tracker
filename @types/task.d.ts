export interface task {
  id: string;
  title: string;
  steps: step[];
  edit?: boolean;
}

interface step {
  completed: boolean;
  data: string;
  id: string;
}

export interface initialContext {
  tasks: task[];
  editing: boolean;
  openModal: boolean;
}

export interface action {
  type: string;
  payload: string;
  payloadId?: string;
  taskPayload?: task;
  stepsPayload?: step[];
  tasksPayload?: task[];
  payloadCause?: string;
  booleanPayload?: boolean;
}

export interface contextTypes extends initialContext {
  handleAddTask: (task: task) => void;
  handleEditTasks: (task: task) => void;
  openCloseModal: (edit: boolean) => void;
  handleDeleteStep: (task: task) => void;
  handleDeleteTask: (id: string) => void;
  handleFillTasks: (tasks: task[]) => void;
  setTaskEditToTrue: (taskId: string) => void;
  changeStepCompleteProperty: (task: task) => void;
}

export interface initialModal extends task {
  errMsg: string;
  errCause: string;
}
