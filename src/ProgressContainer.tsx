import { useContext, useEffect, type FC } from "react";
import ProgressStatus from "./ProgressStatus";
import TaskStepContainer from "./TaskStepContainer";
import Welcome from "./Welcome";
import { SideBarContext } from "../context/SideBarContext";
import { toast, ToastContainer } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

const ProgressContainer: FC<{
  isMobile: boolean;
  setIsSideBarOpen: (value: React.SetStateAction<boolean>) => void;
}> = function ({ isMobile, setIsSideBarOpen }) {
  const { isError, error } = useContext(SideBarContext);

  useEffect(() => {
    if (isError)
      toast.error(error?.message, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
      });
  }, [isError, error]);

  return (
    <div className="progress-container">
      {isMobile && (
        <FontAwesomeIcon
          onClick={() => {
            setIsSideBarOpen(true);
          }}
          className="menu-icon"
          icon={faBars}
        />
      )}
      <ToastContainer />
      <Welcome />
      <ProgressStatus />
      <TaskStepContainer />
    </div>
  );
};

export default ProgressContainer;
