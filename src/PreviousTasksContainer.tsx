import { Box } from "@mui/material";
import PreviousTask from "./PreviousTask";
import { useContext } from "react";
import { SideBarContext } from "../context/SideBarContext";

function PreviousTasksContainer() {
  const { activities } = useContext(SideBarContext);

  return (
    <Box
      component="div"
      sx={{
        maxHeight: "350px",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        marginBottom: "1rem",
      }}
    >
      {activities.map((obj) => (
        <PreviousTask key={obj._id} data={obj} />
      ))}
    </Box>
  );
}

export default PreviousTasksContainer;
