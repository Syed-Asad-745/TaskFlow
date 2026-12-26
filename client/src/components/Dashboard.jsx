import StatCards from "./StatCards";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    async function fetchTasks() {
      const response = await fetch("http://localhost:3000/api/tasks");
      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }
      const data = await response.json();
      setTasks(data);
    }
    fetchTasks();
  }, []);
  return (
    <main className="flex flex-col w-full p-6 gap-6 ml-60 mb-6">
      <div>
        <h1 className="text-3xl">Dashboard</h1>
        <p>Welcome to your personal Task management page!</p>
      </div>
      <StatCards />
      <TaskForm />
      <TaskList tasks={tasks} />
    </main>
  );
}
