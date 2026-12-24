import "./App.css";

export default function App() {
  return (
    <div
      id="main-container"
      className="h-dvh w-full flex"
    >
      <aside className="h-full flex flex-col bg-gray-100 w-60 shrink-0 border-r border-gray-300">
        <h1 className="m-4 text-2xl border-b border-gray-300 pb-4">TaskFlow</h1>
        <nav className="flex flex-col px-6 gap-2">
          <button className="hover:bg-blue-300 px-2 py-1 rounded-md transition cursor-pointer">All Tasks</button>
          <button className="hover:bg-blue-300 px-2 py-1 rounded-md transition cursor-pointer">Active</button>
          <button className="hover:bg-blue-300 px-2 py-1 rounded-md transition cursor-pointer">Completed</button>
        </nav>
        <button className="mt-auto mx-4 mb-6 bg-blue-500 px-2 py-1 rounded-md text-xs text-white cursor-pointer hover:bg-blue-400 transition">Logout</button>
      </aside>

      <main className="flex flex-col w-full">
        <div className="m-6">
          <h1 className="text-3xl">Dashboard</h1>
          <p>Welcome to your personal Task management page!</p>
        </div>
        <div className="flex">
          <div className="h-20 w-60 m-6 bg-white shadow-[0px_0px_4px_lightgray] rounded-md border border-gray-300 px-6 py-2">Tasks completed: 0</div>
          <div className="h-20 w-60 m-6 bg-white shadow-[0px_0px_4px_lightgray] rounded-md border border-gray-300 px-6 py-2">Tasks Pending: 0</div>
        </div>

        <div className="m-6 flex flex-col justify-center items-center gap-12">
          <form className="border border-gray-300 rounded-md shadow-[0px_0px_4px_lightgray] w-fit pr-6 py-2">
            <input
              type="text"
              placeholder="enter task here..."
              className="mx-4 border-b border-gray-300 outline-none px-4 py-1"
            />
            <button
              type="submit"
              className="text-green-500 bg-green-100 px-4 py-1 rounded-md cursor-pointer hover:bg-green-500 hover:text-white transition"
            >
              Add
            </button>
          </form>

          <div className="flex flex-col justify-center items-center w-full border border-gray-300 shadow-[0px_0px_4px_lightgray] rounded-md p-6">
            <h2 className="text-xl underline mb-6">Your TaskList</h2>
            <div className="flex gap-4 justify-start items-center w-full">
              <input
                type="checkbox"
                className="h-6 w-6 outline-none"
              />
              <p>Task title can go here and it is upto 250 characters as we set in our db table constraint if I remember it right Task title can go here and it is upto 250 characters as we set in our db table constraint if I remember it right</p>
              <button className="bg-red-100 text-red-500 px-4 py-1 ml-auto rounded-md cursor-pointer hover:bg-red-500 hover:text-white transition">Delete</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
