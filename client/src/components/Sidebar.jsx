// Sidebar.jsx
export default function Sidebar({ taskFilter, setTaskFilter, setLoggedIn }) {
  async function handleLogout() {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      setLoggedIn(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  return (
    <aside className="h-full flex flex-col items-center p-6 fixed bg-gray-50 w-60 border-r border-gray-300">
      <h1 className="w-full text-2xl">TaskFlow</h1>
      <hr className="w-full border border-gray-300 my-4" />
      <nav className="w-full flex flex-col items-center gap-3">
        <button
          onClick={() => setTaskFilter("all")}
          className={`text-left px-2 py-1 w-full rounded-md hover:-translate-y-1 transition cursor-pointer ${taskFilter === "all" ? "bg-blue-500 text-white" : "bg-transparent"}`}
        >
          All Tasks
        </button>
        <button
          onClick={() => setTaskFilter("active")}
          className={`text-left px-2 py-1 w-full rounded-md hover:-translate-y-1 transition cursor-pointer ${taskFilter === "active" ? "bg-blue-500 text-white" : "bg-transparent"}`}
        >
          Active
        </button>
        <button
          onClick={() => setTaskFilter("completed")}
          className={`text-left px-2 py-1 w-full rounded-md hover:-translate-y-1 transition cursor-pointer ${taskFilter === "completed" ? "bg-blue-500 text-white" : "bg-transparent"}`}
        >
          Completed
        </button>
      </nav>
      <button
        onClick={handleLogout}
        className="w-full mt-auto px-4 py-2 bg-transparent rounded-md text-xs text-blue-500 font-bold cursor-pointer hover:bg-blue-500 hover:text-white transition"
      >
        Logout
      </button>
    </aside>
  );
}
