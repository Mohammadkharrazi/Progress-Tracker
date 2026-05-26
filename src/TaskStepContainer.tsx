import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTree, faPlus } from "@fortawesome/free-solid-svg-icons";
import TaskStep from "./TaskStep";
import { useContext } from "react";
import { TasksContext } from "../context/TasksContext";

function TaskStepContainer() {
  const { tasks, openCloseModal } = useContext(TasksContext);

  return (
    <>
      <div className="tasks-header">
        <h2>
          <FontAwesomeIcon icon={faTree} /> Active tasks & step branches
        </h2>
        <div
          onClick={() => openCloseModal(false)}
          className="add-task-btn add-btn"
        >
          <FontAwesomeIcon icon={faPlus} />
        </div>
      </div>
      <div className="tasks-steps-container">
        {tasks.length === 0 ? (
          <p
            style={{
              textAlign: "center",
              color: "#737373",
              fontSize: "0.95rem",
            }}
          >
            Your tasks will appear here
          </p>
        ) : (
          tasks.map((task) => <TaskStep key={task.id} task={task} />)
        )}
      </div>
    </>
  );
}

export default TaskStepContainer;
