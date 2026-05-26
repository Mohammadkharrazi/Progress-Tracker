import { Box, LinearProgress, Typography } from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine } from "@fortawesome/free-solid-svg-icons";
import { useContext } from "react";
import { SideBarContext } from "../context/SideBarContext";

function ShowAverage() {
  const { activities } = useContext(SideBarContext);

  const totalSteps = activities.reduce((acc, activity) => {
    activity.tasks.forEach((task) => (acc += task.steps.length));
    return acc;
  }, 0);
  const completedSteps = activities.reduce((acc, activity) => {
    activity.tasks.forEach(
      (task) => (acc += task.steps.filter((step) => step.completed).length)
    );
    return acc;
  }, 0);

  const calcAvg = Math.floor((completedSteps * 100) / totalSteps);

  return (
    <div className="avg-progress">
      <Box
        component="div"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "calc(0.75rem + 0.1vw)",
          fontWeight: "600",
          marginBottom: "0.5rem",
          color: "#2c5e2a",
        }}
      >
        <Box component="span">
          <FontAwesomeIcon icon={faChartLine} /> Avg. previous progress
        </Box>
      </Box>
      <LinearProgress
        variant="determinate"
        value={calcAvg || 0}
        sx={{
          bgcolor: "#d0e2c8",
          borderRadius: "40px",
          height: "12px",
          width: "100%",
          overflow: "hidden",
          "& .MuiLinearProgress-bar": {
            background: "linear-gradient(90deg, #4caf50, #2e7d32);",
            borderRadius: "inherit",
          },
        }}
      />
      <Typography
        variant="h3"
        sx={{
          fontSize: "calc(1.7rem + 0.4vw)",
          fontWeight: "800",
          color: "#1c4d1a",
          marginTop: "8px",
        }}
      >
        {calcAvg || 0}%
      </Typography>
      <Typography variant="body1" sx={{ fontSize: "0.7rem", marginTop: "6px" }}>
        based on past days
      </Typography>
    </div>
  );
}

export default ShowAverage;
