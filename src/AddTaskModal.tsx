import {
  faList,
  faPlus,
  faPlusCircle,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Box, Button, Modal, Typography } from "@mui/material";
import { useContext, useEffect, useReducer } from "react";
import { TasksContext } from "../context/TasksContext";
import type { action, initialModal, step, task } from "../@types/task";
import ErrorComponent from "./ErrorComponent";
import { SideBarContext } from "../context/SideBarContext";

const initialState: initialModal = {
  id: "",
  title: "",
  steps: [{ completed: false, data: "", id: String(Date.now()) }],
  errMsg: "",
  errCause: "",
};

function reducer(state: initialModal, action: action): initialModal {
  switch (action.type) {
    case "enterTitle":
      return { ...state, title: action.payload, errCause: "", errMsg: "" };
    case "enterStep":
      return {
        ...state,
        steps: state.steps.map((step) =>
          step.id === action.payloadId
            ? { ...step, data: action.payload }
            : step,
        ),
        errCause: "",
        errMsg: "",
      };
    case "setSteps":
      return { ...state, steps: action.stepsPayload as step[] };
    case "addStepInput":
      return {
        ...state,
        steps: [
          ...state.steps,
          { completed: false, data: "", id: String(Date.now()) },
        ],
        errCause: "",
        errMsg: "",
      };
    case "deleteStepInput":
      return {
        ...state,
        steps: state.steps.filter((step) => step.id !== action.payloadId),
        errCause: "",
        errMsg: "",
      };
    case "setTaskId":
      return { ...state, id: action.payload };

    case "showError":
      return {
        ...state,
        errMsg: action.payload,
        errCause: action.payloadCause as string,
      };

    case "reset":
      return initialState;
    default:
      return { ...state };
  }
}

function AddTaskModal() {
  const {
    openModal,
    tasks,
    editing,
    openCloseModal,
    handleAddTask,
    handleEditTasks,
  } = useContext(TasksContext);
  const { updateActivities } = useContext(SideBarContext);

  const [{ title, steps, errCause, errMsg, id }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  useEffect(() => {
    if (editing === true) {
      const taskToEdit = tasks.find((task) => task.edit) as task;
      dispatch({ type: "enterTitle", payload: taskToEdit.title });
      dispatch({
        type: "setSteps",
        payload: "",
        stepsPayload: taskToEdit.steps,
      });
      dispatch({ type: "setTaskId", payload: taskToEdit.id });
    }
  }, [editing]);

  function handleOnClick() {
    try {
      if (title === "")
        throw new Error("Title should not be empty", { cause: "title" });

      const emptyStep = steps.find((step) => step.data === "");
      if (emptyStep) throw new Error("Fill all the steps", { cause: "steps" });

      if (editing) handleEdit();
      else handleAdd();

      openCloseModal(false);
      dispatch({ type: "reset", payload: "" });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.log(err);
      dispatch({
        type: "showError",
        payload: err.message,
        payloadCause: err.cause,
      });
    }
  }

  function handleAdd() {
    const newTask: task = {
      id: String(Date.now()),
      title,
      steps,
    };

    handleAddTask(newTask);
    const updatedTasks = [...tasks, newTask];
    updateActivities(updatedTasks);
  }

  function handleEdit() {
    const newTask = {
      id,
      title,
      steps,
    };

    handleEditTasks(newTask);
    const updatedTasks = tasks.map((task) =>
      task.id === newTask.id ? newTask : task,
    );
    updateActivities(updatedTasks);
  }

  return (
    <div>
      <Modal open={openModal} component="div" onClose={openCloseModal}>
        <Box
          component="div"
          sx={{
            maxWidth: "480px",
            width: "100%",
            outline: "none",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            borderRadius: "1.8rem",
            marginTop: "2rem",
            background: "#f8fff4",
            padding: "1.2rem",
            border: "1px solid #b8daa4",
          }}
        >
          <Box
            component="div"
            sx={{
              background: "white",
              border: "none",
              borderRadius: "inherit",
              padding: "1.2rem",
              boxShadow: "0 8px 20px rgba(0, 0, 0, 0.05)",
            }}
          >
            <Box
              component="div"
              sx={{
                "& h3": {
                  marginBottom: "12px",
                  color: "#2b5e1f",
                  fontSize: "1.17rem",
                },
                "& input": {
                  width: "100%",
                  padding: "12px 16px",
                  borderRadius: "60px",
                  border: "1px solid #cbe0c0",
                  marginBottom: "16px",
                  fontFamily: "inherit",
                },
              }}
            >
              <Typography variant="h3">
                <FontAwesomeIcon icon={faPlusCircle} />{" "}
                {editing ? "Edit" : "Create new"} task
              </Typography>
              <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) =>
                  dispatch({ type: "enterTitle", payload: e.target.value })
                }
              />
              {errCause === "title" && <ErrorComponent message={errMsg} />}
            </Box>
            <Box
              component="div"
              sx={{
                background: "#f8fef4",
                borderRadius: "1rem",
                padding: "12px",
                "& p": {
                  fontWeight: "600",
                  display: "block",
                  marginBottom: "8px",
                },
                "& div": {
                  marginBottom: "10px",
                  "& div": {
                    display: "flex",
                    gap: "8px",
                    marginBottom: "12px",
                    position: "relative",
                    "& input": {
                      flex: "1",
                      padding: "8px 14px",
                      borderRadius: "40px",
                      border: "1px solid #cbe0c0",
                    },
                    "& button": {
                      background: "none",
                      border: "none",
                      color: "#b87333",
                      minWidth: 0,
                    },
                  },
                },
              }}
            >
              <Typography variant="body1">
                <FontAwesomeIcon icon={faList} /> Steps
              </Typography>
              <Box component="div">
                {steps.map((step) => (
                  <Box key={step.id} component="div">
                    <input
                      type="text"
                      placeholder="Step description"
                      value={step.data}
                      onChange={(e) =>
                        dispatch({
                          type: "enterStep",
                          payload: e.target.value,
                          payloadId: step.id,
                        })
                      }
                    />
                    {steps.length > 1 && (
                      <Button
                        onClick={() =>
                          dispatch({
                            type: "deleteStepInput",
                            payload: "",
                            payloadId: step.id,
                          })
                        }
                        sx={{
                          background: "none",
                          border: "none",
                          color: "#b87333",
                          position: "absolute",
                          right: "1px",
                          padding: "4px 11px",
                        }}
                      >
                        ✖
                      </Button>
                    )}
                  </Box>
                ))}
              </Box>
              {errCause === "steps" && <ErrorComponent message={errMsg} />}
              <Button
                onClick={() => dispatch({ type: "addStepInput", payload: "" })}
                sx={{
                  background: "#eaf5e3",
                  border: "1px solid #b8daa4",
                  borderRadius: "60px",
                  padding: "8px 20px",
                  fontWeight: "500",
                  cursor: "pointer",
                  color: "#252525",
                  fontSize: "0.9rem",
                  lineHeight: 0,
                  letterSpacing: 0,
                  textTransform: "none",
                }}
              >
                <FontAwesomeIcon icon={faPlus} /> Add another step
              </Button>
            </Box>
            <Box
              component="div"
              sx={{
                display: "flex",
                gap: "12px",
                justifyContent: "flex-end",
                marginTop: "20px",
              }}
            >
              <Button
                onClick={() => {
                  openCloseModal(false);
                  dispatch({ type: "reset", payload: "" });
                }}
                sx={{
                  textTransform: "none",
                  background: "#eef2ea",
                  color: "#252525",
                  border: "none",
                  padding: "8px 22px",
                  borderRadius: "40px",
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleOnClick}
                sx={{
                  textTransform: "none",
                  background: "#3c8c3e",
                  border: "none",
                  padding: "8px 28px",
                  borderRadius: "40px",
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                {editing ? "Edit" : "Add"} Task
              </Button>
            </Box>
          </Box>
        </Box>
      </Modal>
    </div>
  );
}

export default AddTaskModal;
