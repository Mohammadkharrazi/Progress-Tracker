/* eslint-disable no-case-declarations */
import {
  createContext,
  type FC,
  type ReactNode,
  useContext,
  useEffect,
  useReducer,
} from "react";
import type {
  action,
  activity,
  contextTypes,
  initialContext,
} from "../@types/sidebar";
import { useMutation, useQuery } from "@tanstack/react-query";
import { TasksContext } from "./TasksContext";
import type { task } from "../@types/task";
import { toast } from "react-toastify";

const SideBarContext = createContext<contextTypes>({} as contextTypes);

const initialState: initialContext = {
  activities: [],
};

const API_URL = "http://localhost:5000/api/activity";

function reducer(state: initialContext, action: action): initialContext {
  switch (action.type) {
    case "addNewActivity":
      const activity = action.payload as activity;

      return {
        ...state,
        activities: [activity, ...state.activities],
      };
    case "setActivityActive":
      return {
        ...state,
        activities: state.activities.map((activity) =>
          activity._id === action.payloadId
            ? { ...activity, active: true }
            : { ...activity, active: false },
        ),
      };
    case "updateActivities":
      const tasks = action.payloadTasks as task[];

      return {
        ...state,
        activities: state.activities.map((activity) =>
          activity.active ? { ...activity, tasks: tasks } : activity,
        ),
      };
    case "deleteActivity":
      return {
        ...state,
        activities: state.activities.filter(
          (activity) => activity._id !== action.payloadId,
        ),
      };
    default:
      return { ...state };
  }
}

const SideBarProvider: FC<{ children: ReactNode }> = function ({ children }) {
  const [{ activities }, dispatch] = useReducer(reducer, initialState);
  const { tasks, handleFillTasks, handleDeleteTask, handleDeleteStep } =
    useContext(TasksContext);

  // getting activities from DB function
  const fetchActivity = async function () {
    const res = await fetch(API_URL);

    if (!res.ok) throw new Error("Failed to fetch");

    return res.json();
  };

  // on initial render, we get activities from DB
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["activity"],
    queryFn: fetchActivity,
  });

  // sending activities to DB function
  const postActivity = async function (newActivity: activity) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newActivity),
    });

    if (!res.ok) throw new Error("Failed to add day");

    return res.json();
  };

  // sending activities to DB
  const postMutation = useMutation({
    mutationFn: postActivity,
    onSuccess: (serverActivity) => {
      dispatch({
        type: "addNewActivity",
        payload: serverActivity,
      });
      handleAddActivityTasks(serverActivity);
    },
    onError: (err) => {
      toast.error(err.message, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
      });
    },
  });

  const updateDB = async function (activity: activity) {
    const res = await fetch(`${API_URL}/${activity._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(activity),
    });

    if (!res.ok) throw new Error("Failed to update Data Base");

    return res.json();
  };

  const putMutation = useMutation({
    mutationFn: updateDB,
    onError: (err) => {
      toast.error(err.message, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
      });
    },
  });

  const deleteActivityFromDB = async function (id: string) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("Failed to delete activity");

    return res.json();
  };

  const deleteMutation = useMutation({
    mutationFn: deleteActivityFromDB,
    onError: (err) => {
      toast.error(err.message, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
      });
    },
  });

  // on mount, if there is no activities in DB, one activity will be open and will send to DB
  function addNewActivity() {
    const newActivity = {
      date: new Date().toISOString(),
      active: false,
      _id: "",
      tasks: [],
    };

    postMutation.mutate(newActivity);
  }

  function handleDeleteActivity(id: string) {
    dispatch({ type: "deleteActivity", payloadId: id });

    deleteMutation.mutate(id);
  }

  // this function will add an specific activity's tasks(find it with its Id) to state
  function handleAddActivityTasks(activity: activity) {
    handleFillTasks(activity.tasks);
    dispatch({ type: "setActivityActive", payloadId: activity._id });
  }

  // when user add task or update an step, this function will be called to update activiteis array and sending new tasks array for that specific activity to DB
  function updateActivities(tasks: task[]) {
    const findActivity = activities.find(
      (actvity) => actvity.active,
    ) as activity;
    const updatedActivity = {
      ...findActivity,
      tasks: tasks,
    };

    putMutation.mutate(updatedActivity);

    dispatch({ type: "updateActivities", payloadTasks: tasks });
  }

  function deleteTaskFromDB(id: string) {
    const updatedTasks = tasks.filter((task) => task.id !== id);

    updateActivities(updatedTasks);
    handleDeleteTask(id);
  }

  function deleteStepFromDB(task: task, stepId: string) {
    const updatedTaskSteps = {
      ...task,
      steps: task.steps.filter((step) => step.id !== stepId),
    };

    const updatedTasks = tasks.map((t) =>
      t.id === updatedTaskSteps.id ? updatedTaskSteps : t,
    );

    console.log(updatedTaskSteps, updatedTasks);

    updateActivities(updatedTasks);
    handleDeleteStep(updatedTaskSteps);
  }

  useEffect(() => {
    if (isLoading === false && isError === false) {
      // check if DB's data is empty
      if (data.data.length === 0) {
        console.log("no data");
        addNewActivity();
      }
      // if DB is not empty, we will add the fetched data to state so we can show it
      if (data.data.length !== 0) {
        console.log(data.data[1]);
        data.data.forEach((obj: activity) =>
          dispatch({ type: "addNewActivity", payload: obj }),
        );
        handleAddActivityTasks(data.data[data.data.length - 1]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, isError]);

  return (
    <SideBarContext.Provider
      value={{
        error,
        isError,
        activities,
        addNewActivity,
        deleteStepFromDB,
        updateActivities,
        deleteTaskFromDB,
        handleDeleteActivity,
        handleAddActivityTasks,
      }}
    >
      {children}
    </SideBarContext.Provider>
  );
};

export { SideBarContext, SideBarProvider };
