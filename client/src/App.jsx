import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [taskFilter, setTaskFilter] = useState("all");

  return (
    <div
      id="main-container"
      className="h-100dvh w-full flex"
    >
      <Sidebar
        taskFilter={taskFilter}
        setTaskFilter={setTaskFilter}
      />
      <Dashboard
        taskFilter={taskFilter}
        setTaskFilter={setTaskFilter}
      />
    </div>
  );
}
