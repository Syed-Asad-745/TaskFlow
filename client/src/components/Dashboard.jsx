import StatCards from "./StatCards";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { useEffect, useState } from "react";

export default function Dashboard({ taskFilter, setTaskFilter }) {
  const [tasks, setTasks] = useState([]);

  const filteredTasks = tasks.filter((task) => {
    if (taskFilter === "active") {
      return !task.completed;
    }
    if (taskFilter === "completed") {
      return task.completed;
    }
    return true;
  });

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
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks`, {
        credentials: "include",
      });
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
      <StatCards
        tasks={tasks}
        setTaskFilter={setTaskFilter}
      />
      <TaskForm onAddTask={handleAddTask} />
      <TaskList
        tasks={filteredTasks}
        onDeleteTask={handleDeleteTask}
        onCompleteTask={handleCompleteTask}
      />
    </main>
  );
}
