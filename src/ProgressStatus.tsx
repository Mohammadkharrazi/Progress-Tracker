import CircularProgress from "@mui/material/CircularProgress";
import { Box } from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHourglassHalf,
  faCodeBranch,
  faListCheck,
} from "@fortawesome/free-solid-svg-icons";
import { useContext } from "react";
import { TasksContext } from "../context/TasksContext";

function ProgressStatus() {
  const { tasks } = useContext(TasksContext);

  const tasksLeft = tasks.filter((task) => {
    const stepsLeft = task.steps.filter((step) => !step.completed);

    if (stepsLeft.length > 0) return task;
  }).length;
  const totalSteps = tasks.reduce((acc, task) => (acc += task.steps.length), 0);
  const stepsLeft = tasks.reduce((acc, task) => {
    const notCompletedSteps = task.steps.filter(
      (step) => !step.completed
    ).length;

    acc += notCompletedSteps;
    return acc;
  }, 0);
  const stepsCompleted = totalSteps - stepsLeft;
  const dayCompletePercent = Math.floor((stepsCompleted * 100) / totalSteps);

  return (
    <div className="day-recap">
      <div className="ring-progress">
        <Box sx={{ position: "relative", display: "inline-flex" }}>
          <CircularProgress
            variant="determinate"
            value={100}
            size={100}
            thickness={4}
            sx={{
              cx: "65px",
              cy: "65px",
              r: "58px",
              fill: "none",
              color: "rgb(212, 232, 202)",
              strokeWidth: "10px",
              "& .MuiCircularProgress-circle": {
                strokeLinecap: "round",
              },
            }}
          />
          <CircularProgress
            variant="determinate"
            value={dayCompletePercent || 0}
            size={100}
            thickness={4}
            sx={{
              position: "absolute",
              cx: "65px",
              cy: "65px",
              r: "58px",
              fill: "none",
              color: "rgb(76, 175, 80)",
              strokeWidth: "10px",
              strokeLinecap: "round",
              strokeDasharray: "0px, 364.42px",
              strokeDashoffset: "0px",
              transform:
                "translate(65px, 65px) rotate(-90deg) translate(-65px, -65px)",
              "& .MuiCircularProgress-circle": {
                strokeLinecap: "round",
              },
            }}
          />
        </Box>
        <div className="percent">{dayCompletePercent || 0}%</div>
        <div className="percent-description">today's growth</div>
      </div>
      <div className="stats-grid">
        <div className="stats-card">
          <div className="remaining-count">{tasksLeft}</div>
          <div className="stat-label">
            <FontAwesomeIcon icon={faListCheck} /> Tasks Left
          </div>
        </div>
        <div className="stats-card">
          <div className="remaining-count">{totalSteps}</div>
          <div className="stat-label">
            <FontAwesomeIcon icon={faCodeBranch} /> Total Steps
          </div>
        </div>
        <div className="remaining-tasks-badge">
          <FontAwesomeIcon
            icon={faHourglassHalf}
            style={{ fontSize: "calc(1.4rem + 0.5vw)", color: "#4caf50" }}
          />
          <span>
            Focus on <strong>{stepsLeft}</strong> steps to complete day
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProgressStatus;
