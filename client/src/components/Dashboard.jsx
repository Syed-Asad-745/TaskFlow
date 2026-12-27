import StatCards from "./StatCards";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  function handleAddTask(newTask) {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  }

  function handleDeleteTask(taskId) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  }

  function handleCompleteTask(updatedTask) {
    setTasks((prevTasks) => prevTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
  }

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
      <TaskForm onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        onDeleteTask={handleDeleteTask}
        onCompleteTask={handleCompleteTask}
      />
    </main>
  );
}
