import { faClockFour } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Box, Typography } from "@mui/material";
import { useContext, type FC } from "react";
import type { activity } from "../@types/sidebar";
import { dateFormater } from "../helpers/helpers";
import { SideBarContext } from "../context/SideBarContext";
import RedDeleteBtn from "./RedDeleteBtn";

const PreviousTask: FC<{ data: activity }> = function ({ data }) {
  const { tasks, date, active } = data;
  const { handleAddActivityTasks, handleDeleteActivity } =
    useContext(SideBarContext);
  const totalSteps = tasks.reduce((acc, task) => {
    acc += task.steps.length;
    return acc;
  }, 0);
  const stepsLeft = tasks.reduce((acc, task) => {
    const notCompletedSteps = task.steps.filter(
      (step) => !step.completed,
    ).length;

    acc += notCompletedSteps;
    return acc;
  }, 0);
  const stepsCompleted = totalSteps - stepsLeft;
  const dayCompletePercent = Math.floor((stepsCompleted * 100) / totalSteps);

  return (
    <Box
      onClick={() => handleAddActivityTasks(data)}
      component="div"
      sx={{
        boxShadow: active ? "0px 2px 3px inset rgba(2, 117, 9, 0.49)" : "",
        background: "#f6fef2",
        borderRadius: "1.2rem",
        padding: "0.7rem 0.8rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderLeft: "5px solid #5fa04f",
        transition: "all 0.1s",
        cursor: "pointer",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.2rem" }}>
        <RedDeleteBtn
          onClick={() => handleDeleteActivity(data._id as string)}
        />
        <Typography
          variant="body1"
          sx={{
            fontWeight: "500",
            color: "#2a4b25",
            fontSize: "calc(0.7rem + 0.3vw)",
          }}
        >
          <FontAwesomeIcon icon={faClockFour} /> {dateFormater(date)}
        </Typography>
      </div>
      <Typography
        variant="body1"
        sx={{
          background: "#c8e6b5",
          padding: "0.2rem 0.9rem",
          borderRadius: "30px",
          fontWeight: "700",
          fontSize: "0.8rem",
          color: "#1b5e1a",
        }}
      >
        {dayCompletePercent || 0}%
      </Typography>
    </Box>
  );
};

export default PreviousTask;
