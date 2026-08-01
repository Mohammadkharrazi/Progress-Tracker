import PreviousTasksContainer from "./PreviousTasksContainer";
import ShowAverage from "./ShowAverage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSeedling,
  faPlus,
  faCalendarAlt,
} from "@fortawesome/free-solid-svg-icons";
import { Typography } from "@mui/material";
import { useContext, type FC } from "react";
import { SideBarContext } from "../context/SideBarContext";
import RedDeleteBtn from "./RedDeleteBtn";

const SideBar: FC<{
  isMobile: boolean;
  setIsSideBarOpen: (value: React.SetStateAction<boolean>) => void;
}> = function ({ isMobile, setIsSideBarOpen }) {
  const { addNewActivity } = useContext(SideBarContext);

  const marginBottom = isMobile ? "0.5rem" : "0";

  return (
    <div className="sidebar-container">
      <div className="sidebar-header">
        <Typography
          variant="h3"
          sx={{
            fontWeight: "650",
            fontSize: "calc(1rem + 0.5vw)",
            color: "#2c5e2a",
            letterSpacing: "-0.3px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom,
          }}
        >
          <div>
            <FontAwesomeIcon icon={faSeedling} /> Growth log
          </div>
          {isMobile && <RedDeleteBtn onClick={() => setIsSideBarOpen(false)} />}
        </Typography>

        <button onClick={addNewActivity} className="add-progress-btn add-btn">
          {isMobile && "Add new day"} <FontAwesomeIcon icon={faPlus} />
        </button>
      </div>

      <ShowAverage />

      <Typography
        variant="h6"
        sx={{
          marginBottom: "12px",
          fontWeight: "600",
          color: "#376e33",
          fontSize: "calc(0.9rem + 0.1vw)",
        }}
      >
        <FontAwesomeIcon icon={faCalendarAlt} /> Recent days
      </Typography>

      <PreviousTasksContainer />
    </div>
  );
};

export default SideBar;
