import { createContext, type FC, type ReactNode, useReducer } from "react";
import type {
  action,
  initialContext,
  contextTypes,
  task,
} from "../@types/task";

const TasksContext = createContext<contextTypes>({} as contextTypes);

const initialState: initialContext = {
  tasks: [],
  editing: false,
  openModal: false,
};

function reducer(state: initialContext, action: action): initialContext {
  switch (action.type) {
    case "openCloseModal":
      return {
        ...state,
        openModal: !state.openModal,
        editing: action.booleanPayload as boolean,
      };
    case "addTask":
      return { ...state, tasks: [...state.tasks, action.taskPayload as task] };
    case "fillTasks":
      return { ...state, tasks: action.tasksPayload as task[] };
    case "changeStepCompleteProperty":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.taskPayload?.id ? action.taskPayload : task,
        ),
      };
    case "deleteTask":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payloadId),
      };
    case "deleteStep":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.taskPayload?.id ? action.taskPayload : task,
        ),
      };
    case "setTaskEditToTrue":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payloadId
            ? { ...task, edit: true }
            : { ...task, edit: false },
        ),
      };
    case "editTask":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.taskPayload?.id ? action.taskPayload : task,
        ),
      };
    default:
      return { ...state };
  }
}

const TasksProvider: FC<{ children: ReactNode }> = function ({ children }) {
  const [{ openModal, tasks, editing }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  function openCloseModal(edit: boolean) {
    dispatch({ type: "openCloseModal", payload: "", booleanPayload: edit });
  }

  // when we add task this function will used
  function handleAddTask(task: task) {
    dispatch({
      type: "addTask",
      payload: "",
      taskPayload: task,
    });
  }

  function changeStepCompleteProperty(task: task) {
    dispatch({
      type: "changeStepCompleteProperty",
      payload: "",
      taskPayload: task,
    });
  }

  // when we want to fill the tasks list(for example when we want to load tasks from another day) this function will be used
  function handleFillTasks(tasks: task[]) {
    dispatch({ type: "fillTasks", payload: "", tasksPayload: tasks });
  }

  function handleDeleteTask(id: string) {
    dispatch({ type: "deleteTask", payload: "", payloadId: id });
  }

  function handleDeleteStep(task: task) {
    dispatch({ type: "deleteStep", payload: "", taskPayload: task });
  }

  function setTaskEditToTrue(taskId: string) {
    dispatch({ type: "setTaskEditToTrue", payload: "", payloadId: taskId });
  }

  function handleEditTasks(task: task) {
    dispatch({ type: "editTask", payload: "", taskPayload: task });
  }

  return (
    <TasksContext.Provider
      value={{
        tasks,
        editing,
        openModal,
        handleEditTasks,
        handleAddTask,
        openCloseModal,
        handleFillTasks,
        handleDeleteTask,
        handleDeleteStep,
        setTaskEditToTrue,
        changeStepCompleteProperty,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
};

export { TasksProvider, TasksContext };
