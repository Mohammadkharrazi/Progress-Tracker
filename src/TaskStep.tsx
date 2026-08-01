import { Typography, Box } from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFolderOpen,
  faCheckCircle,
  faPencil,
} from "@fortawesome/free-solid-svg-icons";
import { useContext, type FC } from "react";
import type { task } from "../@types/task";
import { TasksContext } from "../context/TasksContext";
import { SideBarContext } from "../context/SideBarContext";
import { firstLetterCapitalizer } from "../helpers/helpers";
import RedDeleteBtn from "./RedDeleteBtn";

const TaskStep: FC<{ task: task }> = function ({ task }) {
  const {
    tasks,
    openCloseModal,
    setTaskEditToTrue,
    changeStepCompleteProperty,
  } = useContext(TasksContext);
  const { updateActivities, deleteTaskFromDB, deleteStepFromDB } =
    useContext(SideBarContext);

  const allSteps = task.steps.length;
  const completedStepsCount = task.steps.filter(
    (step) => step.completed,
  ).length;
  const completedPercent = Math.floor((completedStepsCount * 100) / allSteps);
  return (
    <div className="task-container">
      <div className="task-header">
        <Typography
          variant="h5"
          gutterBottom
          sx={{
            fontSize: "calc(1rem + 0.3vw)",
            fontWeight: "700",
            color: "#1e5620",
          }}
        >
          <FontAwesomeIcon icon={faFolderOpen} style={{ color: "#5fad4a" }} />{" "}
          {firstLetterCapitalizer(task.title)}
        </Typography>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <Typography
            variant="h6"
            gutterBottom
            sx={{
              fontSize: "calc(0.6rem + 0.3vw)",
              fontWeight: "700",
              color: "#2c6e2a",
              background: "#e1f3da",
              borderRadius: "60px",
              padding: "0.2rem 0.9rem",
            }}
          >
            {completedPercent}% done
          </Typography>
          <FontAwesomeIcon
            onClick={() => {
              openCloseModal(true);
              setTaskEditToTrue(task.id);
            }}
            style={{
              color: "rgb(76, 175, 80)",
              fontSize: "calc(0.65rem + 0.2vw)",
              cursor: "pointer",
            }}
            icon={faPencil}
          />
          <RedDeleteBtn onClick={() => deleteTaskFromDB(task.id)} />
        </div>
      </div>

      <Box
        component="div"
        sx={{
          marginTop: "12px",
          marginLeft: "20px",
          paddingLeft: "18px",
          borderLeft: "2px dashed #a7d489",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          "& div": {
            display: "flex",
            alignItems: "center",
            gap: "5px",
            position: "relative",
            "&::before": {
              content: '""',
              position: "absolute",
              left: "-20px",
              top: "50%",
              width: "16px",
              height: "2px",
              background: "#9bcd7c",
              borderRadius: "4px",
            },
          },
        }}
      >
        {task.steps.map((step) => (
          <Box
            key={step.id}
            component="div"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <input
                className="checkbox"
                type="checkbox"
                checked={step.completed}
                onChange={() => {
                  const updatedSteps = task.steps.map((s) =>
                    s.id === step.id ? { ...s, completed: !s.completed } : s,
                  );
                  const updatedTask = { ...task, steps: updatedSteps };
                  changeStepCompleteProperty(updatedTask);

                  const updatedTasks = tasks.map((t) =>
                    t.id === updatedTask.id ? updatedTask : t,
                  );
                  updateActivities(updatedTasks);
                }}
              />
              <Typography
                variant="body1"
                sx={{
                  fontSize: "calc(0.85rem + 0.2vw)",
                  fontWeight: "500",
                  color: step.completed ? "#8ab87a" : "#2f4d2d",
                  textDecoration: step.completed ? "line-through" : "none",
                  transition: "all 0.1s",
                }}
              >
                {firstLetterCapitalizer(step.data)}
              </Typography>
            </div>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                marginRight: "20px",
              }}
            >
              {task.steps.length > 1 && (
                <RedDeleteBtn onClick={() => deleteStepFromDB(task, step.id)} />
              )}
            </span>
          </Box>
        ))}
      </Box>
      <Box
        component="div"
        sx={{
          marginTop: "12px",
          color: "#6b8c5c",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <Typography variant="h6" sx={{ fontSize: "0.7rem" }}>
          <FontAwesomeIcon icon={faCheckCircle} /> {completedStepsCount}/
          {allSteps} steps completed
        </Typography>
      </Box>
    </div>
  );
};

export default TaskStep;
