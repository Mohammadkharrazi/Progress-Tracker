import ProgressContainer from "./src/ProgressContainer";
import SideBar from "./src/SideBar";
import AddTaskModal from "./src/AddTaskModal";
import "./index.css";
import { TasksProvider } from "./context/TasksContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SideBarProvider } from "./context/SideBarContext";
import { useEffect, useState } from "react";

function App() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
      },
    },
  });

  const [isMobile, setIsMobile] = useState(false);
  const [isSideBarOpen, setIsSideBarOpen] = useState(true);

  useEffect(() => {
    // a function for responsive styling
    function handleResize() {
      const mobile = window.innerWidth <= 1024;
      setIsMobile(mobile);
      if (mobile) setIsSideBarOpen(false);
      else setIsSideBarOpen(true);
    }

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // when side bar is open and user want to scroll, he can not scroll the main page, just the side bar
  useEffect(() => {
    if (isMobile && isSideBarOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [isMobile, isSideBarOpen]);

  return (
    <QueryClientProvider client={queryClient}>
      <TasksProvider>
        <SideBarProvider>
          <div className="container">
            {isMobile && isSideBarOpen && (
              <div
                className="overlay"
                onClick={() => setIsSideBarOpen(false)}
              ></div>
            )}
            {isSideBarOpen && (
              <SideBar
                isMobile={isMobile}
                setIsSideBarOpen={setIsSideBarOpen}
              />
            )}
            <ProgressContainer
              isMobile={isMobile}
              setIsSideBarOpen={setIsSideBarOpen}
            />
            <AddTaskModal />
          </div>
        </SideBarProvider>
      </TasksProvider>
    </QueryClientProvider>
  );
}

export default App;
