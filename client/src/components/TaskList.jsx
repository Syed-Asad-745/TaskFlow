export default function TaskList({ tasks, onDeleteTask, onCompleteTask }) {
  async function handleComplete(task_id, task_completed) {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks/${task_id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          completed: task_completed,
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to complete task");
      }
      const updatedTask = await response.json();
      onCompleteTask(updatedTask);
    } catch (error) {
      console.error("Update error: ", error);
    }
  }

  async function handleDelete(task_id) {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks/${task_id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Failed to delete task");
      }
      onDeleteTask(task_id);
    } catch (error) {
      console.error("Delete error: ", error);
    }
  }

  return (
    <div className="flex flex-col justify-center items-center w-full border border-gray-300 shadow-[0px_0px_4px_lightgray] rounded-xl p-6">
      <h2 className="text-xl underline mb-6">{tasks.length === 0 ? "Nothing here" : "Your TaskList"}</h2>

      {tasks.map((task) => (
        <div
          key={task.id}
          className="flex gap-4 justify-start items-center w-full mt-6"
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={(e) => handleComplete(task.id, e.target.checked)}
            className="min-h-6 min-w-6 outline-none cursor-pointer"
          />
          <p>{task.title}</p>
          <button
            onClick={() => handleDelete(task.id)}
            className="bg-red-100 text-red-500 px-4 py-1 ml-auto rounded-lg cursor-pointer hover:bg-red-500 hover:text-white transition"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
