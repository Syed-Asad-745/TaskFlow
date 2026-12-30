import { useState } from "react";

export default function TaskForm({ onAddTask }) {
  const [formValue, setFormValue] = useState("");

  async function handleFormSubmit(e) {
    e.preventDefault();
    try {
      const trimmedFormValue = formValue.trim();
      if (trimmedFormValue.length === 0) return;
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          title: trimmedFormValue,
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to add task");
      }
      const newTask = await response.json();
      onAddTask(newTask);
      setFormValue("");
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <form
      onSubmit={handleFormSubmit}
      className="flex justify-center gap-6 w-full border border-gray-300 rounded-xl px-6 py-4 shadow-[0px_0px_4px_lightgray]"
    >
      <input
        type="text"
        placeholder=".....Enter task here....."
        value={formValue}
        onChange={(e) => {
          setFormValue(e.target.value);
        }}
        className="w-full outline-none text-center text-xl"
      />
      <button
        type="submit"
        className="text-blue-700 bg-blue-200 px-4 py-1 rounded-lg ml-auto cursor-pointer hover:bg-blue-500 hover:text-white transition"
      >
        Add
      </button>
    </form>
  );
}
