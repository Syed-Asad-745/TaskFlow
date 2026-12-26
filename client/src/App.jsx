import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <div
      id="main-container"
      className="h-dvh w-full flex"
    >
      <Sidebar />
      <Dashboard />
    </div>
  );
}
